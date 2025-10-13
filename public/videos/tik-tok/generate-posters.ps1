# # Generate posters for 3d-video-1.mp4 to 3d-video-9.mp4
# # powershell -ExecutionPolicy Bypass -File .\generate-posters.ps1
# for ($i = 1; $i -le 8; $i++) {
#     $inputFile = "tik-tok-video-$i.mp4"
#     $outputFile = "tik-tok-video-$i.jpg"

#     if (Test-Path $inputFile) {
#         Write-Host "Processing $inputFile..."
#         ffmpeg -ss 00:00:01 -i $inputFile -vframes 1 -q:v 2 $outputFile
#     } else {
#         Write-Host "File not found: $inputFile"
#     }
# }
