$files = Get-ChildItem -Filter *.html
foreach ($file in $files) {
    # Lê o conteúdo original do arquivo preservando quebras de linha
    $content = Get-Content $file.FullName -Raw -Encoding UTF8
    
    # 1. Atualizar o Rodapé para a versão obrigatória
    $oldFooterRegex = '<p><strong>Atuação profissional pautada pela ética e transparência\.</strong></p>\s*<p>Em conformidade estrita com o Provimento 205/2021 do Conselho Federal da OAB\.</p>'
    $newFooter = '<p>Carlos Eduardo Pimentel de Sá Sant''Anna - OAB/BA 24.021. Atuação profissional pautada pela ética e transparência, em conformidade com o Provimento 205/2021 do Conselho Federal da OAB.</p>'
    $content = [regex]::Replace($content, $oldFooterRegex, $newFooter)
    
    # 2. Atualizar o Selo de Autoridade (remover menção a "Especialista")
    $content = $content -replace '20 Anos de Experiência na Advocacia Especializada em Direito à Saúde', '20 anos de exercício da advocacia litigiosa, preventiva e informativa'
    $content = $content -replace '20 Anos de Exercício Ético na Advocacia Estratégica e Cível', '20 anos de exercício da advocacia litigiosa, preventiva e informativa'
    
    # 3. Adicionar o Script de ESCAPE nas landing pages (para voltar ao index.html)
    # Não adicionamos no index.html pois ele já é o início.
    if ($file.Name -ne 'index.html') {
        # Evitar duplicar script 
        if ($content -notmatch "event.key === 'Escape'") {
            $newBody = @"
    <script>
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape') {
                window.location.href = 'index.html';
            }
        });
    </script>
</body>
"@
            $content = $content -replace '</body>', $newBody
        }
    }

    # Salva o arquivo modificado
    Set-Content -Path $file.FullName -Value $content -Encoding UTF8
}
Write-Host "Arquivos HTML atualizados com sucesso!"
