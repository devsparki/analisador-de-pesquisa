'use client'

import React, { useState, useRef } from 'react'
// Componentes de ícones simples (sem biblioteca externa)
const Upload = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
  </svg>
)

const Link2 = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
  </svg>
)

const FileText = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
  </svg>
)

const Brain = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
  </svg>
)

const Settings = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
)

const Download = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
)

const Copy = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>
)

// Componentes UI básicos
const Card = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`border border-gray-700 rounded-lg shadow p-4 bg-gray-800 ${className}`}>{children}</div>
)

const CardHeader = ({ children }: { children: React.ReactNode }) => (
  <div className="mb-4">{children}</div>
)

const CardTitle = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <h2 className={`text-xl font-bold text-white ${className}`}>{children}</h2>
)

const CardDescription = ({ children }: { children: React.ReactNode }) => (
  <p className="text-gray-400 mt-1">{children}</p>
)

const CardContent = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={className}>{children}</div>
)

const Button = ({ 
  children, 
  onClick, 
  disabled, 
  variant = 'default', 
  size = 'default',
  className = ''
}: any) => {
  const baseClasses = 'rounded font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2'
  const variantClasses = {
    default: 'bg-white text-black hover:bg-gray-200 focus:ring-gray-500',
    outline: 'border border-gray-600 bg-gray-800 text-gray-300 hover:bg-gray-700 focus:ring-gray-500',
    ghost: 'text-gray-300 hover:bg-gray-700 focus:ring-gray-500'
  }
  const sizeClasses = {
    default: 'px-4 py-2',
    sm: 'px-3 py-1.5 text-sm',
    lg: 'px-6 py-3 text-lg'
  }
  
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {children}
    </button>
  )
}

const Input = (props: React.InputHTMLAttributes<HTMLInputElement>) => (
  <input 
    {...props} 
    className={`border border-gray-600 bg-gray-800 text-white rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent placeholder-gray-400 ${props.className || ''}`} 
  />
)

const Label = ({ children, htmlFor }: { children: React.ReactNode; htmlFor?: string }) => (
  <label htmlFor={htmlFor} className="block text-sm font-medium text-gray-300 mb-1">
    {children}
  </label>
)

const Textarea = (props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => (
  <textarea 
    {...props} 
    className={`border border-gray-600 bg-gray-800 text-white rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent resize-vertical placeholder-gray-400 ${props.className || ''}`} 
  />
)

const Select = ({ value, onValueChange, children }: any) => (
  <select
    value={value}
    onChange={(e) => onValueChange(e.target.value)}
    className="border border-gray-600 bg-gray-800 text-white rounded-md px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent"
  >
    {children}
  </select>
)

const SelectTrigger = ({ children }: { children: React.ReactNode }) => <>{children}</>
const SelectValue = ({ placeholder }: { placeholder?: string }) => <>{placeholder}</>
const SelectContent = ({ children }: { children: React.ReactNode }) => <>{children}</>
const SelectItem = ({ value, children }: { value: string; children: React.ReactNode }) => (
  <option value={value}>{children}</option>
)

interface AnalysisResult {
  summary: string
  keyFindings: string
  methodology: string
  conclusions: string
  limitations: string
  recommendations: string
}

export default function Page() {
  const [inputType, setInputType] = useState<'file' | 'url' | 'text'>('file')
  const [file, setFile] = useState<File | null>(null)
  const [url, setUrl] = useState('')
  const [text, setText] = useState('')
  const [systemPrompt, setSystemPrompt] = useState(`Você é um analista de pesquisa especializado em artigos acadêmicos, documentação técnica e publicações. Sua tarefa é fornecer análise e resumo abrangentes.

Por favor, analise o conteúdo fornecido e estruture sua resposta no seguinte formato JSON:
{
  "summary": "Uma visão geral concisa de 2-3 parágrafos do conteúdo principal e propósito",
  "keyFindings": "Liste as descobertas, achados ou pontos principais mais importantes (3-5 pontos)",
  "methodology": "Descreva os métodos de pesquisa, abordagem ou estrutura usada",
  "conclusions": "Resume as principais conclusões e sua importância",
  "limitations": "Identifique quaisquer limitações, lacunas ou áreas de melhoria mencionadas",
  "recommendations": "Forneça recomendações acionáveis ou próximos passos baseados na análise"
}

Foque em precisão, clareza e insights acionáveis. Se o conteúdo for documentação técnica, adapte a análise para focar em detalhes de implementação, casos de uso e aplicações práticas.`)
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [showSystemPrompt, setShowSystemPrompt] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (selectedFile: File) => {
    if (selectedFile.type === 'application/pdf' || selectedFile.type === 'text/plain') {
      setFile(selectedFile)
      setError(null)
    } else {
      setError('Por favor, selecione um arquivo PDF ou de texto')
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile) {
      handleFileSelect(droppedFile)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = () => resolve(reader.result as string)
      reader.onerror = error => reject(error)
    })
  }

  const fetchUrlContent = async (url: string): Promise<string> => {
    try {
      const response = await fetch(`https://api.allorigins.win/get?url=${encodeURIComponent(url)}`)
      const data = await response.json()
      return data.contents
    } catch (error) {
      throw new Error('Falha ao buscar conteúdo da URL. Verifique a URL ou tente copiar o conteúdo diretamente.')
    }
  }

  const analyzeContent = async () => {
    setLoading(true)
    setError(null)
    setAnalysis(null)

    try {
      let messages: any[] = [
        {
          role: 'system',
          content: systemPrompt
        }
      ]

      if (inputType === 'file' && file) {
        const base64File = await fileToBase64(file)
        messages.push({
          role: 'user',
          content: [
            { type: 'text', text: 'Por favor, analise este documento.' },
            { 
              type: 'file', 
              file: { 
                filename: file.name, 
                file_data: base64File 
              } 
            }
          ]
        })
      } else if (inputType === 'url' && url) {
        const urlContent = await fetchUrlContent(url)
        messages.push({
          role: 'user',
          content: `Por favor, analise este conteúdo de ${url}:\n\n${urlContent.substring(0, 50000)}`
        })
      } else if (inputType === 'text' && text) {
        messages.push({
          role: 'user',
          content: `Por favor, analise este conteúdo:\n\n${text}`
        })
      } else {
        throw new Error('Por favor, forneça conteúdo para analisar')
      }

      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 300000) // 5 minute timeout

      try {
        const response = await fetch('https://oi-server.onrender.com/chat/completions', {
          method: 'POST',
          headers: {
            'customerId': 'cus_SfsyI4x4C6Tqsp',
            'Content-Type': 'application/json',
            'Authorization': 'Bearer xxx'
          },
          body: JSON.stringify({
            model: 'openrouter/claude-sonnet-4',
            messages: messages
          }),
          signal: controller.signal
        })

        clearTimeout(timeoutId)

        if (!response.ok) {
          throw new Error(`Análise falhou: ${response.status} ${response.statusText}`)
        }

        const data = await response.json()
        const content = data.choices[0]?.message?.content

        if (!content) {
          throw new Error('Nenhuma análise recebida da IA')
        }

        // Try to parse JSON response
        try {
          const parsedAnalysis = JSON.parse(content)
          setAnalysis(parsedAnalysis)
        } catch {
          // If not JSON, create structured response from text
          setAnalysis({
            summary: content.substring(0, 1000),
            keyFindings: 'Análise fornecida na seção de resumo',
            methodology: 'Não identificado explicitamente na resposta',
            conclusions: 'Veja resumo para principais conclusões',
            limitations: 'Não identificado explicitamente na resposta',
            recommendations: 'Veja resumo para recomendações'
          })
        }
      } catch (fetchError) {
        clearTimeout(timeoutId)
        if (fetchError instanceof Error && fetchError.name === 'AbortError') {
          throw new Error('Análise expirou. Tente com um documento mais curto.')
        }
        throw fetchError
      }

    } catch (err) {
      setError(err instanceof Error ? err.message : 'Análise falhou. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch (err) {
      console.error('Failed to copy to clipboard:', err)
    }
  }

  const downloadAnalysis = () => {
    if (!analysis) return
    
    const analysisText = Object.entries(analysis)
      .map(([key, value]) => {
        const formattedKey = key.replace(/([A-Z])/g, ' $1').toUpperCase()
        return `${formattedKey}:\n${value}\n\n`
      })
      .join('')
    
    const blob = new Blob([analysisText], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'research-analysis.txt'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-black">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 rounded-full bg-gray-800">
              <Brain className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white">Analisador de Pesquisa</h1>
          </div>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Análise e resumo de artigos de pesquisa, documentação e publicações com IA. 
            Obtenha insights abrangentes, principais descobertas e recomendações acionáveis.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Upload className="h-5 w-5" />
                  Entrada de Conteúdo
                </CardTitle>
                <CardDescription>
                  Escolha como você gostaria de fornecer o conteúdo para análise
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Input Type Selection */}
                <div>
                  <Label htmlFor="input-type">Método de Entrada</Label>
                  <Select value={inputType} onValueChange={(value: 'file' | 'url' | 'text') => setInputType(value)}>
                    <SelectItem value="file">
                      📄 Carregar Arquivo (PDF, TXT)
                    </SelectItem>
                    <SelectItem value="url">
                      🔗 URL da Web
                    </SelectItem>
                    <SelectItem value="text">
                      📝 Colar Texto
                    </SelectItem>
                  </Select>
                </div>

                {/* File Upload */}
                {inputType === 'file' && (
                  <div>
                    <Label>Carregamento de Documento</Label>
                    <div 
                      className="border-2 border-dashed border-gray-600 rounded-lg p-8 text-center cursor-pointer hover:border-gray-500 transition-colors bg-gray-800"
                      onDrop={handleDrop}
                      onDragOver={handleDragOver}
                      onClick={() => fileInputRef.current?.click()}
                    >
                      {file ? (
                        <div className="space-y-2">
                          <FileText className="h-12 w-12 text-white mx-auto" />
                          <p className="font-medium text-white">{file.name}</p>
                          <p className="text-sm text-gray-400">
                            {(file.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <Upload className="h-12 w-12 text-gray-400 mx-auto" />
                          <p className="text-white">Solte seu documento aqui ou clique para navegar</p>
                          <p className="text-sm text-gray-400">Suporta arquivos PDF e TXT</p>
                        </div>
                      )}
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      className="hidden"
                      accept=".pdf,.txt"
                      onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
                    />
                  </div>
                )}

                {/* URL Input */}
                {inputType === 'url' && (
                  <div>
                    <Label htmlFor="url-input">URL do Documento</Label>
                    <Input
                      id="url-input"
                      placeholder="https://exemplo.com/artigo-pesquisa.pdf"
                      value={url}
                      onChange={(e) => setUrl(e.target.value)}
                    />
                    <p className="text-sm text-gray-400 mt-1">
                      Digite a URL de um documento ou publicação online
                    </p>
                  </div>
                )}

                {/* Text Input */}
                {inputType === 'text' && (
                  <div>
                    <Label htmlFor="text-input">Colar Conteúdo</Label>
                    <Textarea
                      id="text-input"
                      placeholder="Cole aqui o conteúdo do seu artigo de pesquisa, documentação ou texto de publicação..."
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      rows={8}
                    />
                    <p className="text-sm text-gray-400 mt-1">
                      Cole o texto completo que você deseja analisar
                    </p>
                  </div>
                )}

                {/* System Prompt Configuration */}
                <div className="border-t pt-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Settings className="h-4 w-4" />
                    <Label>Configuração da Análise</Label>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowSystemPrompt(!showSystemPrompt)}
                    >
                      {showSystemPrompt ? 'Ocultar' : 'Mostrar'}
                    </Button>
                  </div>
                  
                  {showSystemPrompt && (
                    <div>
                      <Label htmlFor="system-prompt">Prompt do Sistema</Label>
                      <Textarea
                        id="system-prompt"
                        value={systemPrompt}
                        onChange={(e) => setSystemPrompt(e.target.value)}
                        rows={6}
                        className="text-sm"
                      />
                      <p className="text-sm text-gray-400 mt-1">
                        Personalize como a IA analisa seu conteúdo
                      </p>
                    </div>
                  )}
                </div>

                {/* Analyze Button */}
                <Button 
                  onClick={analyzeContent} 
                  disabled={loading || (!file && !url && !text)}
                  className="w-full"
                  size="lg"
                >
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-black border-t-transparent" />
                      Analisando...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Brain className="h-4 w-4" />
                      Analisar Conteúdo
                    </div>
                  )}
                </Button>

                {error && (
                  <div className="p-4 border border-red-600 bg-red-900 rounded-lg">
                    <p className="text-red-300 text-sm">{error}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Results Section */}
          <div className="space-y-6">
            {analysis ? (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Brain className="h-5 w-5" />
                      Resultados da Análise
                    </CardTitle>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" onClick={downloadAnalysis}>
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button variant="outline" size="sm" onClick={() => copyToClipboard(JSON.stringify(analysis, null, 2))}>
                        <Copy className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <CardDescription>
                    Análise e insights abrangentes gerados por IA
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Summary */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-white border-b border-gray-600 pb-1">
                      Resumo
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{analysis.summary}</p>
                  </div>

                  {/* Key Findings */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-white border-b border-gray-600 pb-1">
                      Principais Descobertas
                    </h3>
                    <div className="text-gray-300 leading-relaxed whitespace-pre-line">
                      {analysis.keyFindings}
                    </div>
                  </div>

                  {/* Methodology */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-white border-b border-gray-600 pb-1">
                      Metodologia
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{analysis.methodology}</p>
                  </div>

                  {/* Conclusions */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-white border-b border-gray-600 pb-1">
                      Conclusões
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{analysis.conclusions}</p>
                  </div>

                  {/* Limitations */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-white border-b border-gray-600 pb-1">
                      Limitações
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{analysis.limitations}</p>
                  </div>

                  {/* Recommendations */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-semibold text-white border-b border-gray-600 pb-1">
                      Recomendações
                    </h3>
                    <p className="text-gray-300 leading-relaxed">{analysis.recommendations}</p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card className="h-96 flex items-center justify-center">
                <CardContent>
                  <div className="text-center space-y-4">
                    <div className="p-4 rounded-full bg-gray-800 mx-auto w-fit">
                      <Brain className="h-8 w-8 text-gray-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium text-white mb-2">Pronto para Analisar</h3>
                      <p className="text-gray-400">
                        Carregue um documento, forneça uma URL ou cole texto para começar com análise por IA
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <FileText className="h-5 w-5 text-white" />
                Múltiplos Formatos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300">
                Suporte para documentos PDF, URLs da web e entrada de texto direta. Analise artigos de pesquisa, 
                documentação técnica e publicações de qualquer fonte.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Brain className="h-5 w-5 text-white" />
                Análise com IA
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Análise avançada de IA usando Claude Sonnet 4 para compreensão abrangente,
extração de descobertas importantes e insights metodológicos.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Settings className="h-5 w-5 text-white" />
                Personalizável
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300">
                Personalize a abordagem de análise com prompts de sistema configuráveis. 
                Adapte o foco da IA às suas necessidades e requisitos específicos de pesquisa.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
