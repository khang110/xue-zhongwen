# Build & triển khai

## Build production

```bash
npm run build
node .output/server/index.mjs
```

Tiến độ ôn tập (SRS) lưu trong SQLite tại `server/database/app.db` (tự tạo khi chạy lần đầu, không đưa vào git) — đây là nguồn dữ liệu chung cho mọi thiết bị đăng nhập cùng tài khoản Google, nên khi triển khai thật cần host trên máy có ổ đĩa bền vững (không phải môi trường serverless tạm thời).

## Triển khai lên VPS miễn phí (Google Cloud Always Free)

Vì dùng SQLite trên đĩa cục bộ, app cần chạy trên một máy chủ có ổ đĩa bền vững — không hợp với nền tảng serverless (Vercel/Netlify free) vì ổ đĩa ở đó tạm thời, dữ liệu SRS có thể mất bất cứ lúc nào. Google Cloud có gói **Always Free** cho 1 VM `e2-micro`, chạy 24/7, miễn phí vĩnh viễn (cần thẻ để xác minh danh tính, không bị trừ tiền nếu không tự nâng cấp). Khác với Oracle, GCP không khoá "home region" theo tài khoản nên không gặp lỗi tương tự.

### 0. Cài & đăng nhập gcloud CLI (máy local)

1. Cài Google Cloud CLI: tải tại [cloud.google.com/sdk](https://cloud.google.com/sdk/docs/install), hoặc `winget install Google.CloudSDK`.
2. `gcloud init` — đăng nhập tài khoản Google.
3. **Trên Windows**: mặc định `gcloud compute ssh`/`scp` dùng PuTTY (plink), sẽ hỏi xác nhận "Store key in cache?" một cách tương tác gây treo khi chạy không tương tác. Set biến môi trường sau để chuyển sang OpenSSH có sẵn của Windows (không hỏi lại):
   ```powershell
   $env:CLOUDSDK_SSH_USE_OPENSSH = "true"
   ```
4. Kiểm tra billing account đang **mở** (`OPEN: True`) — Compute Engine bắt buộc phải có billing dù dùng free tier:
   ```bash
   gcloud billing accounts list
   ```
   Nếu chưa có, vào [console.cloud.google.com/billing](https://console.cloud.google.com/billing) để thêm phương thức thanh toán (không bị trừ tiền nếu không tự nâng cấp khỏi Always Free) — bước này phải tự làm trên trình duyệt vì cần nhập thông tin thẻ.

### 1. Tạo project + VM

```bash
# Tạo project riêng cho app (bỏ qua nếu dùng project có sẵn)
gcloud projects create hoc-tieng-trung-b3 --name="Hoc Tieng Trung B3"
gcloud config set project hoc-tieng-trung-b3

# Gắn billing account đang mở vào project (lấy ACCOUNT_ID từ bước 0.4)
gcloud billing projects link hoc-tieng-trung-b3 --billing-account=<BILLING_ACCOUNT_ID>

gcloud services enable compute.googleapis.com
```

1. Tạo VM (region miễn phí chỉ có `us-west1`, `us-central1`, `us-east1`):
   ```bash
   gcloud compute instances create hoc-tieng-trung \
     --zone=us-central1-a \
     --machine-type=e2-micro \
     --image-family=ubuntu-2204-lts \
     --image-project=ubuntu-os-cloud \
     --boot-disk-size=30GB \
     --boot-disk-type=pd-standard \
     --tags=http-server,https-server
   ```
2. Mở port 80/443 (chỉ cần làm 1 lần cho cả project):
   ```bash
   gcloud compute firewall-rules create allow-http --allow=tcp:80 --target-tags=http-server
   gcloud compute firewall-rules create allow-https --allow=tcp:443 --target-tags=https-server
   ```
3. Lấy Public IP:
   ```bash
   gcloud compute instances describe hoc-tieng-trung --zone=us-central1-a \
     --format='get(networkInterfaces[0].accessConfigs[0].natIP)'
   ```

### 2. Cài đặt trên VM

```bash
gcloud compute ssh hoc-tieng-trung --zone=us-central1-a
```

(lệnh này tự tạo SSH key và kết nối, không cần quản lý file key thủ công như Oracle). Trong phiên SSH:

```bash
# Cài Node.js 24.x
curl -fsSL https://deb.nodesource.com/setup_24.x | sudo -E bash -
sudo apt-get install -y nodejs

# Cài Caddy (reverse proxy + tự động HTTPS)
sudo apt install -y debian-keyring debian-archive-keyring apt-transport-https curl
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | sudo gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' | sudo tee /etc/apt/sources.list.d/caddy-stable.list
sudo apt update && sudo apt install -y caddy

# Tạo user riêng để chạy app (không dùng root)
sudo useradd -r -m -d /opt/hoc-tieng-trung-b3 -s /usr/sbin/nologin nuxtapp

# e2-micro chỉ có 1GB RAM — tạo swap 2GB để "npm run build" (Vite) không bị OOM
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab

exit
```

### 3. Đưa code lên VM và build

```bash
# Từ máy local: đóng gói code, bỏ qua node_modules/build output/secrets/PDF giáo trình (nặng, không cần để chạy app)
tar --exclude=node_modules --exclude=.output --exclude=.nuxt --exclude=.git --exclude=.env --exclude='*.pdf' --exclude=.claude -czf app.tar.gz .

gcloud compute scp app.tar.gz hoc-tieng-trung:/tmp/app.tar.gz --zone=us-central1-a
gcloud compute ssh hoc-tieng-trung --zone=us-central1-a

sudo mkdir -p /opt/hoc-tieng-trung-b3
sudo tar -xzf /tmp/app.tar.gz -C /opt/hoc-tieng-trung-b3
sudo chown -R nuxtapp:nuxtapp /opt/hoc-tieng-trung-b3
cd /opt/hoc-tieng-trung-b3
sudo -u nuxtapp npm install
sudo -u nuxtapp npm run build
exit
```

Tạo `.env` production — cách nhanh nhất là copy thẳng `.env` local đang dùng:

```bash
# Từ máy local
gcloud compute scp .env hoc-tieng-trung:/tmp/app.env --zone=us-central1-a
gcloud compute ssh hoc-tieng-trung --zone=us-central1-a --command="sudo mv /tmp/app.env /opt/hoc-tieng-trung-b3/.env && sudo chown nuxtapp:nuxtapp /opt/hoc-tieng-trung-b3/.env && sudo chmod 600 /opt/hoc-tieng-trung-b3/.env"
```

**Quan trọng**: đăng nhập dùng Google OAuth (xem mục Cài đặt ở README chính) nên phải thêm redirect URI của domain production vào OAuth client trên [console.cloud.google.com/apis/credentials](https://console.cloud.google.com/apis/credentials):

```
https://<domain-production>/api/auth/google
```

Thiếu bước này sẽ báo lỗi `redirect_uri_mismatch` khi đăng nhập từ domain thật.

### 4. Chạy app như một service (tự khởi động lại, tự chạy khi reboot)

```bash
sudo cp deploy/nuxt-app.service /etc/systemd/system/nuxt-app.service
sudo systemctl daemon-reload
sudo systemctl enable --now nuxt-app
sudo systemctl status nuxt-app   # kiểm tra đã chạy
```

### 5. Cấu hình HTTPS qua Caddy

Nếu chưa có domain riêng, dùng dịch vụ miễn phí như [DuckDNS](https://www.duckdns.org) để có một subdomain trỏ về Public IP của VM, hoặc dùng `<PUBLIC_IP>.nip.io` (tự phân giải về chính IP đó, không cần cấu hình DNS).

```bash
sudo nano /etc/caddy/Caddyfile   # sửa theo mẫu ở deploy/Caddyfile, thay domain thật vào
sudo systemctl reload caddy
```

Caddy sẽ tự xin chứng chỉ HTTPS (Let's Encrypt) cho domain đó. Sau bước này, mở `https://<domain>` trên điện thoại — truy cập được từ bất kỳ đâu có mạng.

### 6. Cập nhật code sau này

Vì code đã push lên GitHub, cách nhanh nhất là cho VM tự `git pull` thay vì đóng gói/scp lại từ đầu:

```bash
# Một lần duy nhất: chuyển /opt/hoc-tieng-trung-b3 (đang là thư mục giải nén từ tar) thành git clone thật
gcloud compute ssh hoc-tieng-trung --zone=us-central1-a --command="cd /opt/hoc-tieng-trung-b3 && sudo -u nuxtapp git init -b master && sudo -u nuxtapp git remote add origin https://github.com/khang110/xue-zhongwen.git && sudo -u nuxtapp git fetch origin master && sudo -u nuxtapp git reset --hard origin/master"
```

**Git LFS** (một lần duy nhất): file audio của phần bài tập nghe (`public/audio/workbook/*.mp3`, ~60 MB) được lưu qua Git LFS, nên VM cần cài `git-lfs` thì `git pull` / `git lfs pull` mới lấy được:

```bash
gcloud compute ssh hoc-tieng-trung --zone=us-central1-a --command="sudo apt-get install -y git-lfs && cd /opt/hoc-tieng-trung-b3 && sudo -u nuxtapp git lfs install && sudo -u nuxtapp git lfs pull"
```

`deploy/update.sh` đã có sẵn bước `git lfs pull` sau mỗi lần pull (bỏ qua êm nếu chưa cài git-lfs — khi đó trang bài tập vẫn chạy nhưng không phát được audio).

Từ lần sau, mỗi khi sửa code xong, chỉ cần:

```bash
git push                    # đẩy code mới lên GitHub (làm ở máy local như bình thường)
.\deploy\redeploy.ps1       # VM tự pull + npm install + npm run build + restart service
```

`deploy/redeploy.ps1` chỉ là wrapper gọi `deploy/update.sh` trên VM qua SSH — có thể chạy tay lệnh `gcloud compute ssh ... --command="bash /opt/hoc-tieng-trung-b3/deploy/update.sh"` nếu không dùng PowerShell.

### 7. Tự động deploy khi push (GitHub Actions)

`.github/workflows/deploy.yml` chạy `npm test`, rồi SSH vào VM chạy `deploy/update.sh` mỗi khi push lên `master`. Thiết lập một lần:

1. Tạo SSH key riêng cho CI (không passphrase): `ssh-keygen -t ed25519 -f gh-deploy -C "github-actions" -N ""`
2. Nối `gh-deploy.pub` vào `~/.ssh/authorized_keys` của một user trên VM có sudo không cần mật khẩu (cần chạy được `sudo -u nuxtapp` và `sudo systemctl restart`).
3. Thêm secrets ở GitHub repo (Settings → Secrets and variables → Actions):
   - `VM_HOST`: IP public của VM
   - `VM_USER`: user SSH ở bước 2
   - `VM_SSH_KEY`: nội dung file private key `gh-deploy`
4. Xoá file `gh-deploy` và `gh-deploy.pub` khỏi máy local sau khi đã dán vào GitHub.

Nếu test fail thì không deploy. Vẫn có thể deploy tay bằng `.\deploy\redeploy.ps1`.

### Trạng thái triển khai hiện tại

- **URL**: https://zhongwen.duckdns.org/ (subdomain miễn phí của [DuckDNS](https://www.duckdns.org), trỏ A record về IP VM — cập nhật IP tại trang DuckDNS nếu VM đổi IP)
- **Project GCP**: `hoc-tieng-trung-b3`
- **VM**: `hoc-tieng-trung`, zone `us-central1-a`, machine type `e2-micro`, IP `136.65.122.242`
- Đăng nhập Google dùng chung cấu hình `.env` local (đã copy trực tiếp sang VM) — nhớ đã thêm redirect URI `https://zhongwen.duckdns.org/api/auth/google` vào OAuth client trên Google Cloud Console.
- Nếu VM bị xoá/tạo lại, IP public sẽ đổi → cập nhật lại IP cho subdomain `zhongwen` tại trang DuckDNS (không cần đổi domain), và thêm redirect URI mới vào OAuth client nếu domain đổi.
