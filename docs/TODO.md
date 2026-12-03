# TODO & Roadmap — Website O.C.S.I.

## Concluído
- [x] Extração e organização das 98 imagens do PowerPoint institucional (`CONTEÚDO SITE.pptx`)
- [x] Recorte limpo do logotipo da O.C.S.I. (versões horizontal e vertical com fundo transparente)
- [x] Otimização de todas as imagens para WebP (`38,6 MB` → `8,4 MB`)
- [x] Arquitetura Next.js 15 + Tailwind CSS v4 + TypeScript bilíngue (`PT` e `EN`)
- [x] Navegação institucional agrupada em 2 colunas (*A Instituição* e *Programas & Projectos*)
- [x] Páginas dedicadas para todos os itens de submenu (46+ páginas estáticas)
- [x] Página interativa do Organograma / Estrutura Organizacional (`/organograma`)
- [x] Secção da Equipa com fotos reais (Fernando Faustino, Edina Capitango, Nunes Lunga Umue)
- [x] Integração de informações oficiais de `sisterdomingas.org` (501(c)(3) EUA, cores dos 9 grupos, reconhecimentos) e `ocsiangola.org/giving-gala`
- [x] Integração dos vídeos oficiais do canal `@CasaDaCriancaSantaIsabel` (canções, entrevistas e salas de formação)
- [x] Mosaicos fotográficos editoriais com Lightbox em tela cheia
- [x] Mars Scroll Animations v2.0 (entradas e saídas suaves bidirecionais) + marquee dos parceiros
- [x] Responsividade verificada de smartphone (`375px`) até Smart TV Full HD / 4K (`1920px+` / `2560px+`)
- [x] Página de Notícias (`/noticias`) e página de Blog (`/blog`) com leitura individual
- [x] Documentação completa (`DESIGN.md`, `docs/PRD.md`, `docs/ARQUITETURA.md`, `docs/TODO.md`)
- [x] Repositório publicado no GitHub (`Jutxica/site-ocsi-santa-isabel`)

---

## Pendentes / Próximos Passos (Dependem de Material da O.C.S.I.)
- [ ] **Equipa:** Adicionar foto oficial e sobrenome/depoimento da **Julieta (Recursos Humanos)**, além de frases opcionais de **Fernando Faustino** e **Edina Capitango (Mana Sabina)**
- [ ] **Transparência:** Anexar os relatórios anuais de actividades e demonstrações financeiras em PDF na pasta `public/docs/` e ligá-los na página `/transparencia`
- [ ] **Prémios e Reconhecimentos:** Adicionar fotografias ou certificados escaneados de prémios recebidos pela O.C.S.I. e pela Irmã Domingas
- [ ] **Deploy em Produção:** Ligar o repositório `Jutxica/site-ocsi-santa-isabel` na **Vercel** ou **Netlify** e apontar o domínio oficial (ex: `ocsiangola.org`)
- [ ] **SEO & Analytics:** Configurar `sitemap.xml`, `robots.txt`, Open Graph image e Google Analytics / Search Console após definir o domínio final
- [ ] **CMS (Opcional futuro):** Se a equipa de comunicação quiser publicar notícias e artigos do blog sem editar código, conectar um CMS leve (Sanity, Strapi ou TinaCMS) substituindo `src/data/content-posts.ts`
