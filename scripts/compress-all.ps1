# PowerShell script to compress all videos in subfolders
# Path: scripts/compress-all.ps1
# winget install --id Gyan.FFmpeg -e


$RootDir = "public/videos"
$Extensions = @("*.mp4", "*.mov", "*.mkv", "*.avi", "*.webm")

Write-Host "🔍 Scanning $RootDir for video files..."

foreach ($ext in $Extensions) {
    $files = Get-ChildItem -Path $RootDir -Recurse -File -Filter $ext
    foreach ($file in $files) {
        $dir = $file.DirectoryName
        $base = [System.IO.Path]::GetFileNameWithoutExtension($file.Name)
        $out = Join-Path $dir "$base-compressed.mp4"

        Write-Host "🎬 Compressing: $($file.FullName)"

        ffmpeg -y -i "$($file.FullName)" `
            -c:v libx264 -preset veryfast -crf 23 -pix_fmt yuv420p `
            -movflags +faststart `
            -c:a aac -b:a 128k `
            "$out"

        Write-Host "✅ Output: $out"
    }
}

Write-Host "✅ All matching videos processed."
