$files = Get-ChildItem -Path "C:\Users\gunji\Downloads\universal-md-viewer\docs" -Recurse -Filter "*.md"
$backticks = [char]96 + [char]96 + [char]96

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw
    $original = $content
    
    # 1. Reverse block code corruption: ``<code v-pre>lang ... </code>``
    $content = [System.Text.RegularExpressions.Regex]::Replace($content, '``<code v-pre>(.*?)\r?\n([\s\S]*?)\r?\n</code>``', {
        param($match)
        $lang = $match.Groups[1].Value
        $code = $match.Groups[2].Value
        $code = $code.Replace('&lt;', '<').Replace('&gt;', '>')
        return "$backticks$lang`n$code`n$backticks"
    })

    # 2. Reverse inline code corruption: <code v-pre>...</code>
    $content = [System.Text.RegularExpressions.Regex]::Replace($content, '<code v-pre>([\s\S]*?)</code>', {
        param($match)
        $code = $match.Groups[1].Value
        $code = $code.Replace('&lt;', '<').Replace('&gt;', '>')
        # If it was inside backticks originally, we just return the code because the backticks are probably still there
        # Wait, if the user replaced ` with <code v-pre>, we should restore the backtick!
        # But what if I had manually added <code v-pre> around `{{.State.Status}}`? I replaced the backticks entirely.
        # Let's just restore the backticks!
        return [char]96 + $code + [char]96
    })

    if ($original -ne $content) {
        Set-Content -Path $file.FullName -Value $content -NoNewline
        Write-Host "Fixed: $($file.FullName)"
    }
}
