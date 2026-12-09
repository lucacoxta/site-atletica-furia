# Atlética Fúria XV de Março · Site institucional

Site oficial da **Atlética Fúria XV de Março**, da UTFPR Campus Cornélio Procópio. Reúne a história, as modalidades, a diretoria, as notícias e os parceiros da atlética em um só lugar, com a identidade visual preta e amarela da Fúria.

**[Visitar site ↗](https://lucacoxta.github.io/site-atletica-furia/)**

![Página inicial do site da Atlética Fúria XV de Março](docs/preview.jpg)

## Páginas

| Página | Conteúdo |
|---|---|
| `index.html` | Início com foto da equipe, números da atlética, modalidades em destaque, eventos e chamada para se associar |
| `atletica.html` | Quem somos, missão, visão, valores e a linha do tempo da Fúria |
| `modalidades.html` | As 12 modalidades e o contato de cada diretor pelo WhatsApp |
| `diretoria.html` | Os 8 setores da diretoria, com atalhos para cada setor |
| `noticias.html` | Seletivas, treinos e resultados |
| `parceiros.html` | Parceiros da atlética e chamada para novas parcerias |
| `contato.html` | Canais oficiais e formulário que abre o e-mail com a mensagem pronta |

## Destaques

- Identidade preta e amarela da Fúria, com tipografia esportiva (Big Shoulders Display e Inter)
- Cabeçalho e rodapé iguais em todas as páginas, com a página atual marcada no menu
- Layout responsivo do celular ao desktop, com menu compacto no celular
- Animações de entrada ao rolar, com `IntersectionObserver`, respeitando o modo de movimento reduzido
- Formulário de contato com validação em JavaScript, sem precisar de servidor
- Imagens otimizadas: a pasta `img` caiu de mais de 40 MB para cerca de 1,4 MB
- Acessibilidade: link para pular ao conteúdo, foco visível, textos alternativos e `aria` no menu
- Metadados para buscadores e para compartilhamento em redes sociais

## Tecnologias

- HTML5
- CSS3 (Grid, Flexbox, variáveis CSS)
- JavaScript
- Font Awesome
- GitHub Pages

## Estrutura

```
index.html ... contato.html   páginas do site
style.css                     estilos
script.js                     menu, animações, ano do rodapé e formulário
img/                          escudo, logos e fotos otimizadas
docs/preview.jpg              print usado neste README
```

## Como rodar

Clone o repositório e abra o `index.html` no navegador:

```bash
git clone https://github.com/lucacoxta/site-atletica-furia.git
```

## Autor

**Lucas da Costa Ferreira**, diretor de marketing da Atlética Fúria XV de Março de 2025 a maio de 2026
[Portfólio](https://lucacoxta.github.io) · [LinkedIn](https://www.linkedin.com/in/lucasdacostaferreira/)
