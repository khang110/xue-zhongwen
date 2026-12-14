# Pull trước rồi mới chạy update.sh, để bản update.sh mới nhất luôn là bản được chạy.
# Cập nhật app trên VM: git push code trước, rồi chạy script này để pull + build + restart từ xa.
$env:CLOUDSDK_SSH_USE_OPENSSH = "true"
$gcloud = "$env:LOCALAPPDATA\Google\Cloud SDK\google-cloud-sdk\bin\gcloud.cmd"
& $gcloud compute ssh hoc-tieng-trung --project=hoc-tieng-trung-b3 --zone=us-central1-a --command="sudo -u nuxtapp git -C /opt/hoc-tieng-trung-b3 pull --ff-only && bash /opt/hoc-tieng-trung-b3/deploy/update.sh"
