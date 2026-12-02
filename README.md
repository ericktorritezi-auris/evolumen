# EvoLumen Academy

Plataforma de cursos online e produtos digitais de saúde emocional do professor Erick Torritezi.
Mais um produto Belle Planner.

## Versões entregues

| Versão | Fase | Data | O que mudou |
|---|---|---|---|
| 1.6.0 | 6 · Lançamento | 2026-11-05 | **Lead Parceiros** (versão exibida na plataforma: **1.3**). Funil interno no menu do administrador, para acompanhar quem você está convidando para divulgar ou ser afiliado. Cada lead tem nome, perfil (**Afiliado** ou **Divulgador**) e mês de entrada; as etapas são Início, Aguardando resposta, Aceitou, Criando acessos e cupom, Explicando como funciona, **Parceiro confirmado** e Sem retorno / desistiu. No computador é um quadro em que se arrasta o card; no celular, uma lista por etapa (recolhível); em qualquer tela dá para mover pelo seletor do card. O horário de cada movimento é guardado, e a tela mostra o **tempo médio (em horas) entre etapas** e o **tempo por lead** (na etapa atual, média por etapa e total no funil). Não tem vínculo com usuários, afiliados, cupons ou matrículas: mover para “Parceiro confirmado” não cria nada. Leads não são excluídos. Migração 019 (tabelas novas). |
| 1.7.0 | 6 · Lançamento | 2026-11-06 | **Acompanhamento de alunos** (versão exibida na plataforma continua **1.3**). Na aba *Matrículas* de cada curso: indicadores, busca, filtros (em andamento, parados, não começaram, concluídos), "parado há mais de X dias" ajustável (3/7/14/30), progresso, última aula concluída e situação de cada aluno, e uma página de detalhe com o curso aula a aula, tempo assistido, quizzes, prova final e certificado. Somente leitura: sem tabelas novas e sem efeito para o aluno. |
| 1.8.0 | 6 · Lançamento | 2026-11-07 | **Simulador de comissão** (versão exibida na plataforma continua **1.3**). Botão *Simulação* em Afiliados (só administrador) abre uma janela onde você informa valor do produto, % de desconto do cupom e % do afiliado e vê o valor com desconto, a comissão e o que sobra para a plataforma. Só faz conta na tela: não grava nada. |
| 1.9.0 | 6 · Lançamento | 2026-11-08 | **Liberar carência** (versão exibida na plataforma continua **1.3**). Na tela de cada afiliado, o botão *Liberar carência* (com confirmação) libera de uma vez as comissões em carência dele: passam a *Liberada* e entram no *Saldo a repassar*. Reembolso em análise, canceladas e já liberadas não mudam. Guarda a data original, quem liberou e quando; o afiliado com painel recebe o aviso de comissão liberada. Migração 020. |
| 2.0.0 | 6 · Lançamento | 2026-11-09 | **EvoLumen Analytics, etapa 1 de 3 · coleta e dados** (versão exibida continua **1.3**). Medição própria de visitas, no lugar do Google Analytics, para plataforma e landings: visitante e visita (cookies `ea_v`/`ea_s` no domínio principal), página, origem (Instagram, Google, WhatsApp, direto…), aparelho, navegador, país/estado/cidade (geolocalização embutida; o IP não é guardado), cupom do link e ligação da compra à visita. Respeita "Não rastrear"; dados brutos por 13 meses (totais por dia ficam). Desligada por padrão (`ANALYTICS_ENABLED=1`); aviso de cookies e tela vêm nas etapas 2 e 3. Migração 021; nova dependência `geoip-lite`. Revisão independente aplicada: endereços com segredo (redefinir senha, pedido, certificado) são guardados sem o segredo; "Não rastrear" também no servidor; o número do visitante sai dos pedidos após 13 meses. Corrige corrida na liberação de carência. |
| 2.1.0 | 6 · Lançamento | 2026-11-10 | **EvoLumen Analytics, etapa 2 de 3 · aviso de cookies** (versão exibida continua **1.3**). Faixa de aviso na plataforma (quando a medição está ligada) com *Entendi* e *Não quero ser medido*; a escolha vale também para as landings (cookie no domínio principal). Nova página pública **Aviso de Privacidade e Cookies** (`/aviso-de-privacidade-e-cookies`, texto-base para sua revisão; a Política de privacidade não muda, então ninguém precisa aceitar de novo), com o controle de recusar/permitir, identificação do controlador/encarregado (Erick Torritezi, com e-mail e telefone) e link *Cookies* no rodapé. Documento `docs/analytics-landing.md` com a linha do script e o texto para a IA da landing. Recusar também apaga as visitas já registradas daquele navegador; a exportação e a exclusão de conta (LGPD) passam a cobrir as visitas. Sem migração. |
| 2.2.0 | 6 · Lançamento | 2026-11-10 | **EvoLumen Analytics, etapa 3 de 3 · a tela** (versão exibida continua **1.3**). Botão *EvoLumen Analytics* no Dashboard (sem item novo no menu) abre a tela, com *Voltar para o dashboard*. Períodos de 7, 30 e 90 dias e filtro Todos os sites / Plataforma / Landings. Mostra: visitantes, visitas, páginas vistas (com comparação com o período anterior), novos e recorrentes, compras e conversão; gráfico de visitas por dia; funil (visitas → landing → página do curso → checkout → pedido → compra aprovada); origem (Instagram, Google, direto…); aparelhos e navegadores; regiões (Brasil por estado e exterior); páginas mais visitadas com entradas e saídas; landings e afiliados por cupom (visitas, checkout, compras, conversão); acessos dos alunos e faixa etária (pela data de nascimento informada). Só administrador. Migração 022 (índices). |
| 2.3.0 | 6 · Lançamento | 2026-11-18 | **Atividade complementar** (versão exibida continua **1.3**). Nova opção na aula, ao lado de *Aula bônus* (nunca as duas), **desmarcada em todas as aulas existentes**: nada muda para cursos e alunos atuais. Na aula marcada, o aluno envia de 1 a 5 links `https://` (nome + endereço) em vez de *Marcar como concluída*; só o professor conclui a aula. Situações: *Aguardando envio*, *Aguardando aprovação*, *Ajustes necessários* (reenvio livre), *Aprovada (nota)*, *Não aprovada* (bloqueado até o professor *Reabrir para novo envio*) e *Dispensada*. O professor avalia (abre os links em nova aba) com resultado, **nota de 0 a 10 com decimais** (obrigatória em Aprovado e Não aprovado) e **resumo** obrigatório; o aluno recebe e-mail e aviso na campainha. Enquanto não aprovada ou dispensada: as aulas seguintes, a prova final e o certificado ficam bloqueados; a atividade conta no percentual do curso. Módulo com atividade não pode ter quiz (validado nos dois sentidos). Onde o professor avalia, **sem item novo no menu**: aviso na campainha (abre direto a avaliação), cartão no Dashboard *N atividades aguardando sua avaliação* (só quando há pendência) e a nova aba **Atividades** do curso (lista, histórico e botão *Dispensar atividade*). As listas mostram 25 envios por vez, com o botão *Carregar mais 25*. Entra também no Acompanhamento de alunos, ao duplicar curso, na exportação/anonimização (LGPD) e no reset de lançamento. Migração 023. |
| 2.3.1 | 6 · Lançamento | 2026-11-18 | **Abas do curso mais limpas** (versão exibida continua **1.3**). *Ver página* e *Ver como aluno* viram dois ícones quadrados (olho e capelo) na mesma linha das abas, com destaque âmbar e balãozinho com o nome ao passar o mouse ou focar com o teclado; abrem em nova aba. Só visual; nenhuma regra muda. Sem migração. |
| 2.4.0 | 6 · Lançamento | 2026-11-18 | **Lembretes do administrador** (versão exibida continua **1.3**). Nada é automático: só envia quando você confirma. **Alunos**: em *Matrículas* do curso, botão *Chamar quem não começou* (grupos: nunca entrou, parado há mais de 7, 14 ou 30 dias; só acesso ativo e vigente); vai por e-mail e campainha. **Afiliados**: em *Afiliados*, botão *Reativar afiliados* (nunca vendeu, sem vender há mais de 30, 60 ou 90 dias; só ativos); vai por e-mail com o cupom do afiliado. Fluxo: escolher o grupo, ver a lista e a quantidade, desmarcar quem quiser, editar assunto e mensagem (`{nome}`, `{curso}`, `{cupom}`), e-mail de teste só para você, tela de confirmação e envio. Regras: no máximo 1 lembrete a cada 10 dias por pessoa (reservado na hora do envio, também contra dois envios simultâneos; se o e-mail não sair, a pessoa não fica bloqueada); matrícula com menos de 3 dias e afiliado cadastrado há menos de 7 dias ainda não entram em *nunca entrou*/*nunca vendeu*; só conta venda com comissão ativa; curso em rascunho não envia; quem se descadastrou fica de fora; o servidor recalcula quem pode receber na hora do envio; token contra envio duplo; até 500 pessoas por envio. Todo e-mail leva o link *Não quero mais receber lembretes* (página pública de confirmação, com opção de voltar a receber); o descadastro vale só para lembretes, não para compra, acesso, certificado ou senha. Entra na exportação e anonimização (LGPD) e no reset de lançamento. Migração 024 (só tabelas novas). |
| 2.6.2 | 6 · Lançamento | 2026-12-02 | **Logo das palestras leva à landing** (versão exibida continua **1.3**). Nas páginas de palestra (página, checkout e confirmação), o logo EvoLumen Corporate abre `https://www.evolumen.com.br` na mesma aba, em vez da vitrine do Academy. Sem migração e sem variável nova. |
| 2.6.1 | 6 · Lançamento | 2026-12-01 | **Palestras: cópia ao comercial** (versão exibida continua **1.3**). A venda e o reembolso de palestra também são enviados aos endereços da nova variável `RESEND_CORP_NOTIFY_TO` (ex.: comercial@evolumen.com.br), sem repetir endereço de administrador. O rodapé dos e-mails de palestra deixa de citar a Belle Planner. Sem migração. |
| 2.6.0 | 6 · Lançamento | 2026-12-01 | **Eventos e palestras (EvoLumen Corporate)** (versão exibida continua **1.3**). Terceiro tipo no cadastro, ao lado de Curso e Produto digital. Não aparece na vitrine: é vendida pelo link `/palestras/<slug>` (o admin mostra o link com botão copiar). Página com tema próprio (Noite, Dourado, Areia), logo EvoLumen Corporate, capa por palestra, CTA *Adquira sua palestra*. Dois valores (online e presencial); o comprador escolhe, e o presencial mostra o aviso de deslocamento, hospedagem e alimentação na página, no checkout, na confirmação e no e-mail. Checkout sem login para **empresa (CNPJ, razão social, responsável, cargo, endereço)** ou **pessoa física (CPF)**, com data pretendida e observações opcionais. Não cria conta nem matrícula: o RH recebe e-mail, e você recebe e-mail e aviso na campainha com os dados da empresa. Sem promoção, cupom ou afiliado. Reembolso manual no pedido (*Cancelar palestra e reembolsar*). Vendas ganham filtro de modalidade e o financeiro, o tipo *Eventos e palestras*. E-mails de palestra saem por **outro Resend** (variáveis `RESEND_CORP_*`). Migração 027. |
| 2.5.2 | 6 · Lançamento | 2026-11-19 | **Cupom de afiliado em promoção** (versão exibida continua **1.3**). Durante uma promoção do site o cupom de afiliado não é mais recusado: fica no campo, o desconto não é aplicado (a pessoa paga o preço promocional) e o aviso diz que a compra será registrada para quem indicou, com o primeiro nome do afiliado. A venda gera a comissão normal (mesmo percentual, sobre o valor pago) e o cupom não é gasto: não conta como uso nem reserva. Cupom da plataforma, de afiliado inativo ou esgotado segue a mensagem anterior. Ao criar uma promoção há a opção **Avisar os afiliados por e-mail** (marcada por padrão, pode desmarcar), com e-mail padrão explicando que o desconto do cupom não vale na promoção mas a venda continua registrada para eles; também dá para enviar depois, por botão na tela da promoção, uma vez só. Migração 026. |
| 2.5.1 | 6 · Lançamento | 2026-11-19 | **Tema Black Friday** (versão exibida continua **1.3**). Novo interruptor *Tema Black Friday* na promoção: enquanto ela estiver no ar o site muda de cara, com cabeçalho e cores escuros e dourados, faixa de topo da campanha, abertura da home com *BLACK FRIDAY*, o desconto, contagem regressiva e a Lumen de óculos escuros, e faixa *Black Friday* nos produtos. Ao terminar, volta ao normal sozinho. Sem migração. |
| 2.5.0 | 6 · Lançamento | 2026-11-19 | **Cupons e promoções** (versão exibida continua **1.3**). Nova tela *Cupons e promoções* com o botão **Nova promoção**: campanha geral do site com desconto em % ou em R$, em todos os produtos ou só nos escolhidos, com início e fim (horário de Brasília). Tag com o desconto nos produtos (home, catálogo, página e checkout), faixa no topo e a Lumen avisando na home. Durante a promoção o cupom, inclusive de afiliado, fica suspenso nos produtos dela, com aviso. Vale o menor preço entre a promoção do site e a do produto, nunca soma; renovação fica de fora. Comissão do afiliado: mesmo percentual, sobre o valor pago. Pedidos guardam a promoção; o financeiro mostra *Vendas em promoção*. Migração 025. |
| 2.4.1 | 6 · Lançamento | 2026-11-18 | **Regra dos 10 dias separada por tipo** (versão exibida continua **1.3**). O lembrete de curso só bloqueia novo lembrete de curso, e o de afiliado só bloqueia novo lembrete de afiliado: quem recebeu um não fica "com lembrete há menos de 10 dias" no outro. Vale também na reserva feita na hora do envio e na coluna *Último lembrete* de cada tela. Os envios já feitos passam a contar só para o seu tipo (o tipo já estava gravado). Sem migração. |

| 1.5.0 | 6 · Lançamento | 2026-11-05 | **Recibo de repasse de comissionamento.** (1) **Cadastro do afiliado**: acima da anotação interna, o campo *Dados para o repasse* (*Chave Pix* ou *Conta bancária*), com chave Pix, ou banco, agência e conta (texto livre, interno). O recibo mostra só a opção escolhida. (2) **Repasse**: ao lançar, o sistema guarda o Pix ou a conta que valia naquele dia; mudar o cadastro depois não altera recibos já emitidos (repasses anteriores à 1.5.0 usam o cadastro atual). (3) **Recibo em PDF** em papel timbrado EvoLumen, com número, valor e valor por extenso, data por extenso (*Paraná, 24 de outubro de 2026*), destino do pagamento e o seu nome, CPF (o do seu cadastro de administrador) e assinatura. Botão *Baixar recibo* em cada repasse, na tela do afiliado (admin) e no painel do próprio afiliado, que só baixa os dele. Repasse anulado não gera recibo. Cada download fica no registro de atividade. Migração 018 (só acrescenta colunas). |
| 1.4.0 | 6 · Lançamento | 2026-11-04 | **Método EPI (Escuta, Pausa e Integração).** (1) **Certificado**: o selo do Método EPI aparece no PDF, à esquerda da assinatura, e o texto padrão passa a citar o método. Certificados já emitidos mantêm o texto de quando foram emitidos. Cursos que têm texto próprio (aba de certificado do curso) também mantêm o seu. (2) **Página `/metodo-epi`** com a arte e o texto do método, aberta a todos (sem login), com o novo item **Método EPI** no menu superior (e no menu do celular) e um link no rodapé. (3) **Selo nos cursos**: na página pública do curso, logo abaixo da caixa de valor e matrícula; e na área do aluno, na página do curso e ao lado das aulas. Produtos digitais (e-books, downloads) não recebem o selo. O selo leva à página do método. |
| 1.3.0 | 6 · Lançamento | 2026-11-03 | **Cockpit EvoLumen: painel de monitoramento ao vivo.** Página à parte, sem login, sem menu e só de leitura, em `/painel/<chave>`. Em *Configurações > Situação do sistema* há a linha **Endereço do painel** com o link completo e os botões *Copiar*, *Abrir* e **Atualizar** (gera outra chave e o link antigo morre na hora, com confirmação). Chave errada dá 404 e há freio contra quem chuta chaves. A página atualiza sozinha a cada 30 s e mostra: faturamento líquido, vendas, renovações, alunos novos, matrículas, reembolsos e ticket médio; **Quem comprou**, **Quem está acessando** e **Alunos novos** (nomes abreviados, nunca e-mail, telefone ou CPF); gráfico de faturamento; cursos mais vendidos; funil (checkouts, pagos, aguardando, expirados, recusados, conversão); afiliados (carência, liberada, paga, saldo, melhores cupons); saúde do sistema e a Lumen comentando o que entrou. Abre em **Total acumulado**; os filtros *Este mês, 7 dias, Hoje* e *Escolher período* trocam os números e cada cartão mostra o acumulado ao lado. Mobile first. |
| 1.2.1 | 6 · Lançamento | 2026-10-31 | **Link para o site do criador.** No bloco *Quem criou a EvoLumen* da página inicial, novo link *Saiba mais sobre o psicoterapeuta Erick Torritezi →* que abre `https://www.ericktorritezi.com.br` **em nova aba** (a EvoLumen continua aberta). Sem rastreamento; leitores de tela ouvem "abre em nova aba". |
| 1.2.0 | 6 · Lançamento | 2026-10-30 | **Programa de afiliados, parte 2: convite e painel do afiliado.** Na ficha do afiliado, o card *Acesso ao painel* tem o botão **Convidar**: cria a conta com senha provisória e manda o e-mail (no primeiro acesso a pessoa escolhe a própria senha e, quando o *Termo do Programa de Afiliados* estiver publicado, lê e aceita). Se o e-mail já é de um aluno, a conta é só ligada, sem senha nova, e o menu *Afiliado* aparece para ele. Administrador e conta bloqueada são recusados. O painel `/afiliado` é **somente leitura**: cupons (código, desconto, % de comissão, link e imagem), vendas (nome abreviado, nunca e-mail, telefone ou CPF), comissão em carência (com dias que faltam), liberada, paga e saldo, e os repasses. Afiliado que não é aluno vê só *Afiliado, Perfil e Ajuda*; quem é as duas coisas vê os dois lados. Login nunca dá acesso a curso. Avisos no sino quando a comissão é liberada e quando um repasse é registrado (este também por e-mail). LGPD: exportação e anonimização incluem os dados de afiliado; o reset de lançamento desvincula o afiliado antes de apagar a conta de teste. O e-mail do afiliado não muda depois que ele tem conta. |
| 1.1.2 | 6 · Lançamento | 2026-10-30 | **Vídeo do Instagram nas aulas e aula bônus.** Em *Conteúdo* do curso, cada aula ganha o campo *Vídeo do Instagram*: cole o link ou o código de incorporação; o sistema guarda só o endereço da publicação e descarta o resto. O aluno vê um cartão e só depois de clicar em *Carregar vídeo* o Instagram é carregado (o endereço do Instagram só é liberado na segurança dessa página). Sem *Carregar*, nada do Instagram roda. Há sempre o link *Abrir no Instagram*. O Instagram não mede o tempo assistido, então o aluno marca *Concluída* na mão. Nova caixa **Aula bônus** (qualquer aula): aparece com selo *Bônus*, mas não entra no percentual, no certificado nem no quiz do módulo, e o aluno vê isso. A **última aula que vale para o certificado** ignora bônus; se ela for do Instagram e o curso tiver prova final, o sistema avisa no editor e **recusa publicar** (a prova final depende de assistir a última aula). Copiar curso leva as duas coisas. A migração 015 cria um **rascunho** da Política de privacidade com o parágrafo do Instagram (revise e publique em *Textos legais*; ninguém aceita de novo antes disso). |
| 1.1.1 | 6 · Lançamento | 2026-10-30 | **Afiliados, parte 1 (você controla tudo)**: novo menu *Afiliados* com cadastro (nome, e-mail, telefone), cockpit (em carência, liberada, repassada, devolvida e saldo a repassar), lista de vendas por afiliado e CSV. O *Cupom* ganha *Afiliado* e *% de comissão* (travam depois da primeira venda). A comissão nasce sozinha na aprovação do pagamento, sobre o valor pago com o desconto do cupom, fica **7 dias em carência** (o prazo de reembolso) e depois é liberada; reembolso ou estorno cancela; estorno depois do repasse deixa o saldo negativo (vermelho); compra do próprio afiliado e afiliado inativo não geram comissão. *Repasses* lançados por você (com anulação e motivo). Em *Textos legais* nasce o **Termo do Programa de Afiliados**, só rascunho: ninguém é obrigado a aceitar ainda. **Tentativas**: quando o aluno gasta a última tentativa do quiz ou da prova final sem passar, o sino avisa você e leva direto à liberação; o campo *Liberar tentativas* aceita de 1 a 10 e o aluno recebe sino e e-mail. Migração 014. |
| 1.1.0 | 6 · Lançamento | 2026-10-29 | **Descrição completa com editor**: no cadastro de curso e de produto, o campo *Descrição completa* ganha o mesmo editor dos Textos legais (título, subtítulo, parágrafo, negrito, itálico, listas, link; a formatação do Word é limpa). O que você escrever aparece igual na página do produto. O HTML é limpo ao salvar (sem script, estilo ou imagem). As descrições antigas continuam como estão até você editá-las. Duplicar leva a descrição formatada. Migração 013 (coluna nova). |
| 1.0.0 | 6 · Lançamento | 2026-10-29 | **Primeira versão em produção.** É a 0.9.0 validada em staging e produção (compra por Pix e cartão, reembolso, estorno, e-mails e campainhas), sem mudança de funcionalidade: só versão e nota. Para abrir ao público: reset dos testes feito, `ALLOW_LAUNCH_RESET` removida e preço real no produto. |
| 0.9.0 | 6 · Lançamento | 2026-10-29 | **Reset de lançamento** em *Lançamento* (menu do administrador): você informa os e-mails das contas de aluno de teste, vê a **prévia** com as contagens, confirma digitando a frase e a sua senha, e só então apaga (pedidos, reembolsos, matrículas, progresso, provas, certificados, aceites, fórum, avaliações, cupons usados, pedidos LGPD, notificações e registros de e-mail dessas contas). Produtos, textos legais, configurações, o administrador e o registro de atividades ficam; o registro guarda só as contagens. Só funciona com `ALLOW_LAUNCH_RESET=1` no Railway (remova depois). **Checklist de go-live** com verificação automática (HTTPS, e-mail, Mercado Pago e webhook, volume, textos legais, produto e preço, compra e reembolso de teste). Textos da landing, perguntas frequentes, ajuda, menus e e-mails agora falam em **produtos** (curso é um tipo de produto). Migração 012 libera a exclusão dos aceites só dentro do reset. Inclui tudo da 0.8.1. |
| 0.8.1 | 6 · Painel e acabamento | 2026-10-28 | **Duplicar** cursos e produtos (botão na lista): abre o cadastro preenchido, sem o endereço (slug); nada é criado até salvar. Leva dados, capa e, no curso, módulos, aulas e anexos; no produto, os arquivos (caixa para desmarcar). Não leva vendas, matrículas, avaliações, cupons nem provas; nasce como rascunho. **Dashboard renovado**: vendas e líquido do mês, alunos com acesso, pendências com atalho, atalhos e o cartão **Saúde do sistema** (servidor, banco e tempo de resposta, e-mail, pagamento, tarefas automáticas, volume e memória). Sai a linha "Fase entregue" e o texto antigo. **Caixas de seleção e opções** alinhadas com o texto em todo o sistema. Aniversário: só "Opcional.". Sem migração nova. Inclui tudo da 0.8.0. |
| 0.8.0 | 6 · Downloads e avaliações | 2026-10-28 | **Limite de downloads** dos produtos digitais: cada aluno baixa cada arquivo 3 vezes (ajustável em Configurações); depois, **pedido com motivo** que você aprova ou nega em *Pedidos de download*, tudo pela campainha, sem e-mail. Download interrompido não conta; acesso cancelado zera o contador. **Avaliação e depoimento**: no produto digital abre após o primeiro download (no curso, após o certificado); estrelas, indicação 0–10 e texto opcional com **aceite** para publicar; você publica ou retira cada depoimento em *Fórum e avaliações*; na página pública aparece com primeiro nome e inicial (ex.: "Ana L."). **Média de estrelas** na vitrine e na página (só com 3 ou mais avaliações; cancelados não contam). **Aviso de novidade** para cursos e produtos: campainha por padrão, e-mail só se marcar. **Produto digital não aparece em Certificados**. **Não publica produto sem arquivos**; avisa ao remover o último arquivo de quem já comprou. Migração 011. Inclui tudo da 0.7.1. |
| 0.7.1 | 6 · Produtos digitais e volume | 2026-10-28 | **Correção**: o formulário de arquivo de apoio da aula não mostrava o campo "Onde guardar" (banco ou volume). Agora mostra, com o modo Automático. Sem outras mudanças. |
| 0.7.0 | 6 · Produtos digitais e volume | 2026-10-28 | **Novo cadastro com escolha do tipo**: Curso ou **Produto digital** (e-book, ferramenta, áudio guiado, pacote). Produto digital tem descrição, capa, vídeo de apresentação opcional, etiqueta e **arquivos para baixar**, sem módulos, aulas, quiz, prova nem certificado. Checkout, Mercado Pago, cupons, reembolso, cortesia e cockpit funcionam igual (o cockpit ganhou o filtro **Tipo**). **Onde guardar cada arquivo**: ao enviar (produto ou apostila de aula) você escolhe **Banco de dados (até 20 MB)** ou **Volume do Railway (até 350 MB)**; o sistema sugere pelo tamanho. Arquivos antigos continuam no banco. Envio direto para o disco (não ocupa memória). Tipos aceitos nos produtos: PDF, EPUB, ZIP, MP3, M4A, WAV, MP4, DOCX, XLSX, PPTX, PNG e JPG, conferidos pelo conteúdo real. Download só para quem tem acesso vigente. Botão **Avisar sobre a atualização** (sino e e-mail, uma vez por alteração). Limpeza automática de arquivos órfãos do volume. E-mails e telas de compra falam "produto" quando for o caso. Migração 010. Inclui tudo da 0.6.1. |
| 0.6.1 | 5 · Campainha | 2026-10-28 | **Campainha de avisos** para o professor e para o aluno (sino ao lado do **?**, com contador). Amarelo = novo; ao abrir ou responder fica cinza e some em 7 dias. Professor: pergunta no fórum, venda, pedido de reembolso, chargeback, pedido de exclusão ou troca de e-mail, aluno com 50% do curso, aulas todas vistas, certificado emitido, avaliação nova e aniversários da semana. Aluno: professor respondeu, pagamento confirmado, certificado pronto, reembolso, resposta ao pedido de dados, prazo do acesso acabando (30, 7 e 1 dias, agora **também por e-mail**), lembretes de estudo e feliz aniversário. O que já estava pendente aparece no sino na primeira subida. Novo campo opcional **Data de nascimento** no perfil. Exclusão de dados apaga os avisos da pessoa. Migração 009. Inclui tudo da 0.6.0. |
| 0.6.0 | 5 · Comunidade, ajuda e LGPD | 2026-10-28 | **Fórum por aula** (só alunos com acesso; o professor responde pelo painel e o aluno é avisado por e-mail; ocultar mensagens; o aluno apaga a própria se ainda não tiver respostas). **Avaliação do curso** (1 a 5 estrelas e NPS) para quem recebeu o certificado, com média e NPS em **Fórum e avaliações**. **Ajuda da Lumen**: botão **?** em cada tela com o passo a passo dela e página **Ajuda** com perguntas frequentes. **LGPD e aceites** no painel: fila de pedidos do titular (prazo de 15 dias, cópia dos dados em JSON, exclusão com anonimização; pedidos com os dados da compra, aceites e certificados ficam guardados por obrigação legal) e consulta e exportação (CSV) dos aceites com data, hora e IP. **Configurações**: contato de suporte, fórum ligado ou desligado, aviso de nova dúvida e situação do sistema. Receita e valor recebido passam a usar o preço do curso (sem juros do parcelamento). Limite de requisições no acompanhamento do pedido. Tag "Sociedade Brasileira de Coaching" removida da landing. Migração 008. |
| 0.5.2 | 4 · Pagamentos (cockpit) | 2026-10-27 | **Cockpit financeiro** em `/admin/financeiro` (receita bruta, devolvido, receita líquida, ticket médio, novas e renovações, conclusões, churn e efetividade; gráfico por dia ou mês; tabelas por curso e por forma de pagamento; filtros de período e curso). Aula: mensagem passa a "Assista sua aula!". Webhook com assinatura inválida agora registra no log um diagnóstico seguro (sem segredos). Sem migração nova. |
| 0.5.1 | 4 · Pagamentos (correções) | 2026-10-20 | Editor visual completo para Termos e Política (títulos, negrito, itálico, sublinhado, listas, citação, link, colagem limpa do Word, sem código; o servidor limpa o HTML). Cupom limitado agora fica reservado enquanto há compra pendente e não vale em dois pedidos ao mesmo tempo. Correção do título "vv1.0". Inclui tudo da 0.5.0. |
| 0.5.0 | 4 · Pagamentos | 2026-10-20 | Checkout com Pix e cartão (Mercado Pago), matrícula automática só após o pagamento aprovado (webhook com assinatura), conta criada na compra com senha provisória por e-mail, cupom reconferido no servidor, renovação por nova compra, reembolso em até 7 dias (aluno pede, administrador aprova, sistema devolve e cancela acesso e certificado), Pix de 30 minutos com e-mail de lembrete, telas Vendas e renovações, Pagamentos e acessos, Textos legais editáveis e simulador de pagamento (só teste/staging). Tabelas passam a usar fonte menor em todas as telas. Migração 007. Guia do Mercado Pago em `docs/GUIA-MERCADO-PAGO.md`. |
| 0.4.0 | 3 · Avaliações, progresso e certificados | 2026-10-19 | Tempo assistido pelo player do YouTube. Quiz por módulo (opcional, não pesa na nota, bloqueia o avanço até a nota mínima). Prova final por curso (libera com mais da metade da última aula assistida). Tentativas (3) e tentativa extra pelo administrador. Certificado em PDF com selo e QR Code, emitido ao passar na prova e concluir 95%, texto e carga horária editáveis, página pública de verificação mínima e revogação. Migração 006. Nova dependência: pdfkit. |
| 0.3.0 | 2 · Etapa de base | 2026-10-19 | Fonte nova (Quicksand + Nunito, instaladas no próprio sistema). Cortesia. Regra "exclui só sem vínculo, senão inativa" em alunos, matrículas, módulos, aulas e cupons. Registro de atividades (30 por página, guardado 30 dias). Cupons com QR Code, imagem PNG (miniatura que abre em janela, baixar) e envio por e-mail. Migração 005. Novas dependências: qrcode e @resvg/resvg-js. |
| 0.2.2 | 2 · Cursos e aulas | 2026-10-18 | Nível do curso ganha a opção "Não se aplica" (não aparece para o público). Nova migração 004. |
| 0.2.1 | 2 · Cursos e aulas | 2026-10-17 | Foto do professor na página inicial. |
| 0.2.0 | 2 · Cursos e aulas | 2026-10-17 | Página inicial pública com vitrine, página de cada curso, painel de cursos (módulos, aulas com vídeo do YouTube, apostilas até 20 MB, capa, preço, acesso e publicação), liberação manual de acesso para teste, Meus cursos, aula com player e progresso, textos legais públicos em /termos e /privacidade. |
| 0.1.1 | 1 · Base e contas | 2026-10-17 | Correção: o administrador agora edita o próprio CPF no perfil (validado e único). O aluno continua sem poder alterar. |
| 0.1.0 | 1 · Base e contas | 2026-10-17 | Login único, primeiro acesso com troca de senha, recuperação de senha, perfil, troca de e-mail em duas etapas, e-mails pelo Resend, PWA, aceites LGPD, auditoria, ambientes staging e produção. |

A versão 1.0 será a primeira entrada em produção. Antes disso, 0.x.

Endereço de produção: https://evolumen.ericktorritezi.com.br

## Variáveis no Railway (cada ambiente)

| Variável | Obrigatória | Para quê |
|---|---|---|
| DATABASE_URL | sim | Postgres do ambiente |
| SESSION_SECRET | sim | 32+ caracteres, diferente em cada ambiente |
| ADMIN_EMAIL | sim, na 1ª subida | e-mail do administrador |
| ADMIN_INITIAL_PASSWORD | sim, na 1ª subida | senha provisória (troca obrigatória no 1º acesso) |
| RESEND_API_KEY | sim | envio de e-mails |
| RESEND_FROM_EMAIL | sim | remetente (noreply@belleplanner.com.br) |
| RESEND_CORP_API_KEY | não | chave do Resend da EvoLumen Corporate (só e-mails de palestra). Sem ela, palestras usam o envio comum |
| RESEND_CORP_FROM_EMAIL | não | remetente da Corporate, ex.: palestras@mail.evolumen.com.br (domínio verificado no Resend da Corporate) |
| RESEND_CORP_NOTIFY_TO | não | e-mails (separados por vírgula) que recebem cópia de cada venda e reembolso de palestra, ex.: comercial@evolumen.com.br |
| RESEND_CORP_REPLY_TO | não | para onde vai a resposta do RH, ex.: contato@evolumen.com.br |
| APP_ENV | não | `staging` ou `production` (detectado pelo Railway) |
| APP_BASE_URL | não | endereço público (detectado pelo Railway) |
| LOG_LEVEL | não | error, warn, info, debug |
| MP_ACCESS_TOKEN | produção: sim para vender | Access Token do Mercado Pago (teste no staging, produção na produção). Sem ele a produção sobe, mas a matrícula mostra "em breve" |
| MP_WEBHOOK_SECRET | obrigatória se houver token | chave secreta do webhook (Webhooks > Configurar notificações) |
| ALLOW_LAUNCH_RESET | só durante a limpeza | `1` liga o reset de lançamento (tela Lançamento). Remova depois de usar. Sem ela, o reset não executa nada |
| PAYMENT_PROVIDER | não | `mercadopago` ou `simulated`. **Nunca `simulated` na produção** (o sistema recusa subir). Sem token, teste e staging usam o simulador |

## Como subir

1. Envie o conteúdo do ZIP para a branch `staging` do GitHub.
2. O Railway faz o deploy; migrações e seeds rodam sozinhos ao iniciar.
3. Confira `/health` e entre com ADMIN_EMAIL e ADMIN_INITIAL_PASSWORD.

## Como testar produtos digitais e o volume (0.7.0)

Antes: crie o volume no Railway do ambiente (serviço do site, caminho `/data`). O sistema lê o caminho sozinho; nenhuma variável nova é necessária. Suba por cima da 0.6.1. A migração 010 roda na subida.

1. **Cursos e produtos** → **Novo cadastro**: aparecem as duas opções. Escolha **Produto digital**. O formulário não pede nível, carga horária nem pré-requisitos. Preencha nome, etiqueta (ex.: E-book), resumo, preço e publique.
2. Na aba **Arquivos** do produto, envie um PDF pequeno e escolha **Banco de dados**. Envie um ZIP ou MP3 e escolha **Volume do Railway**. Ao escolher um arquivo maior que 20 MB, o sistema sugere o volume.
3. Em **Configurações** > situação do sistema nada muda; o volume vale quando a opção **Volume do Railway** aparece habilitada. Se aparecer "indisponível neste ambiente", o volume não está montado.
4. Faça uma **cortesia** do produto para um aluno de teste (ou uma compra pelo simulador). Entre como o aluno: em **Meus cursos** o produto aparece com **Baixar arquivos**. Baixe os dois arquivos e confira que abrem.
5. Teste com a conta de outro aluno sem acesso: não baixa. Teste enviar um arquivo com extensão trocada (ex.: .exe renomeado): é recusado.
6. **Avisar sobre a atualização**: o aluno recebe o aviso no sino e por e-mail, uma vez.
7. Apostila de aula de um **curso** também tem a escolha banco ou volume.
8. **Cockpit financeiro**: o filtro **Tipo** separa cursos e produtos digitais.
9. Teste um arquivo grande (ex.: 100 MB) no volume para conferir o tempo de envio no seu celular ou computador.

## Como testar a campainha (0.6.1)

Suba por cima da 0.6.0. A migração 009 roda na subida.

1. **Sino do professor**: ao lado do **?** (no celular, no topo, ao lado do menu). Tudo que estava pendente (perguntas sem resposta, pedidos de reembolso e de dados) já aparece em amarelo.
2. Como aluno, faça uma pergunta no fórum: o sino do professor ganha um aviso amarelo. Responda pelo botão **Responder**: o aviso fica cinza e o aluno ganha "O professor respondeu sua dúvida".
3. Toque em um aviso: abre a tela certa e ele fica cinza. **Marcar todos como lidos** limpa o contador. Avisos lidos somem depois de 7 dias.
4. Compra aprovada, pedido de reembolso, conclusão de 50% e certificado também acendem o sino (professor e aluno, conforme o caso).
5. **Perfil**: preencha a **Data de nascimento** (opcional). Aniversários dos próximos 7 dias aparecem para o professor, e no dia o aluno recebe o parabéns.
6. **Prazo do acesso**: o aluno é avisado no sino e por e-mail nos dias definidos no curso (padrão 30, 7 e 1). A varredura roda de hora em hora.

## Como testar a Fase 5 (0.6.0)

Suba por cima da 0.5.2. A migração 008 roda na subida.

1. **Fórum**: como aluno com acesso, abra uma aula e escreva em **Dúvidas da aula**. Como administrador você recebe um e-mail e vê a dúvida em **Fórum e avaliações**. Abra a aula e responda; o aluno recebe um e-mail. Teste **Ocultar** e **Mostrar**. O aluno só apaga a própria mensagem se ela ainda não tiver respostas.
2. **Fórum desligado**: em **Configurações**, desmarque o fórum. As aulas passam a mostrar "O fórum está desativado".
3. **Avaliação do curso**: o aluno que recebeu o certificado vê, na página do curso, **Como foi o curso?** (estrelas, nota de 0 a 10 e comentário). Pode mudar depois. A média e o NPS aparecem em **Fórum e avaliações**.
4. **Ajuda**: em qualquer tela toque no **?** ao lado de "Olá, ..." (no celular, ao lado do menu). Abra também **Ajuda** no menu do aluno. O contato de suporte vem de **Configurações**.
5. **LGPD, pedidos**: como aluno, em **Perfil**, peça a exclusão dos dados. Em **LGPD e aceites** o pedido aparece com prazo de 15 dias. **Baixar dados** entrega a cópia em JSON. **Atender** em uma exclusão anonimiza a conta e cancela os acessos (pedidos, aceites e certificados ficam guardados por obrigação legal). Use uma conta de teste.
6. **LGPD, aceites**: na aba **Aceites dos textos**, filtre por aluno ou documento e use **Exportar CSV**.
7. **Configurações**: salve e-mail e WhatsApp de suporte e confira em **Ajuda**. O quadro **Situação do sistema** mostra versão, e-mail, pagamentos e textos publicados.
8. **Landing**: na seção do idealizador restam as tags ABRAPH e ATH.

## Como testar a Fase 4 (0.5.0, 0.5.1 e 0.5.2)

Suba por cima da 0.4.0. A migração 007 roda na subida. Passo a passo do Mercado Pago (conta, credenciais, webhook, variáveis, cartões de teste, Pix real de R$ 1,00): **`docs/GUIA-MERCADO-PAGO.md`**.

1. **Textos legais**: em **Textos legais**, abra o rascunho e escreva no **editor visual** (botões de Título, Subtítulo, Negrito, Itálico, Sublinhado, Lista, Lista numerada, Citação e Link; colar do Word já vem limpo). **Salve o rascunho** e depois **Publique** os dois (o checkout só abre com Termos e Privacidade publicados). Depois de publicado não edita mais; para mudar, crie uma nova versão.
2. **Ensaio com o simulador (staging sem token)**: abra um curso pago como visitante > **Matricular-se**. Preencha, escolha Pix e vá para o pagamento. Como administrador, abra **Vendas e renovações > simulador** e **Aprove**. O comprador recebe o e-mail com a senha provisória, entra e vê o curso. Aprovar duas vezes não duplica nada.
3. **E-mail que já tem conta**: no checkout, o sistema pede para entrar e volta para a compra.
4. **Cupom**: aplique um cupom; o valor é recalculado no servidor. Com cupom de poucos usos, uma compra ainda não paga segura a vaga: outra pessoa vê "reservado em compras em andamento" até o Pix vencer ou o pagamento sair.
5. **Pix vencido**: no simulador use **Vencer** (ou espere 30 minutos): o comprador recebe um e-mail com o link para tentar de novo.
6. **Renovação**: aluno com acesso perto do fim vê **Renovar agora**; o prazo novo é somado ao que resta.
7. **Reembolso**: o aluno abre **Pagamentos**, pede reembolso (até 7 dias). Em **Vendas e renovações** aparece o pedido: **Aprovar** devolve o valor, cancela o acesso e revoga o certificado. **Recusar** avisa o aluno.
8. **Estorno**: no simulador, **Estornar** cancela o acesso.
9. **Mercado Pago de verdade (staging)**: siga o guia: cartão com cartões de teste e depois um Pix real de R$ 1,00 com reembolso.
10. **Cockpit financeiro (0.5.2)**: em **Cockpit financeiro** troque o período (este mês, 30 dias, 90 dias, ano ou período livre) e o curso. Confira receita bruta, devolvido, líquida, churn e efetividade com as vendas de teste. A fórmula está na própria tela ("Como os números são calculados").
11. **Tabelas**: todas as tabelas do painel e das telas do aluno agora usam fonte menor (13 px, cabeçalho 11 px).

## Como testar a Fase 3 (0.4.0)

Suba a pasta por cima da 0.3.0. O deploy instala o `pdfkit` sozinho e a migração 006 roda na subida.

1. **Criar a prova**: em **Cursos > (curso) > Avaliações e certificado**, crie o **Quiz** de um módulo e a **Prova final**. Adicione questões (múltipla escolha ou verdadeiro/falso). Em **Certificado**, preencha a carga horária e veja o exemplo em PDF.
2. **Medir o tempo assistido**: entre como aluno de teste, abra a última aula do curso e assista a mais da metade do vídeo. A **prova final** libera. Antes disso ela aparece bloqueada com o motivo. Na última aula aparece um **contador** (barra com percentual e marca nos 50%) e, na lista de módulos, a linha **Prova final** (bloqueada, liberada ou aprovada). Ao passar de 50% a tela avisa "Prova final liberada!" sem recarregar. Dica: preencha a **duração (min)** de cada aula; o servidor usa esse valor como referência e ignora durações forjadas. Quiz e prova final só mostram a correção (o que errou e a resposta certa) depois que o aluno atinge a nota mínima; antes disso aparece só a nota e o total de acertos. (Se o vídeo não puder ser medido, use **Tentativas > Liberar prova**.)
3. **Quiz bloqueia o avanço**: com quiz no módulo 1, conclua as aulas dele. O módulo 2 fica com cadeado até passar no quiz com 7,0 ou mais.
4. **Tentativas**: erre o quiz até acabarem as 3. Em **Avaliações > Tentativas**, libere **+1 tentativa extra**.
5. **Certificado**: passe na prova final e conclua 95% do curso. O certificado é emitido sozinho (menu **Certificados**) e dá para baixar o PDF. Passou na prova com menos de 95%? A tela diz quantas aulas faltam. Depois do certificado, o progresso só sobe: dá para marcar aulas que faltam, mas não desmarcar (o botão vira "Concluída"). Se o certificado for revogado, a edição volta ao normal.
6. **Verificação pública**: leia o QR do PDF ou use **Verificar certificado** no rodapé. Mostra só nome, curso, carga horária, data e código.
7. **Revogar**: em **Certificados** (admin), revogue com um motivo. A página pública passa a mostrar "Certificado cancelado". Cancelar a matrícula do aluno também revoga.

## Como testar a etapa de base (0.3.0)

Suba a pasta por cima da 0.2.2 (o ZIP é completo nos arquivos alterados e traz o `package-lock.json`: o deploy instala as duas dependências novas sozinho). A migração 005 roda na subida.

1. **Fonte**: abra qualquer tela. Os textos usam Quicksand (títulos) e Nunito (texto).
2. **Cortesias** (menu): escolha um curso, informe um e-mail e um nome. A pessoa recebe o e-mail "Você ganhou um curso" com login e senha provisória. Repita com o mesmo e-mail em outro curso: o e-mail não leva senha.
3. **Cancelar acesso**: na lista de cortesias, cancele uma. O aluno perde o acesso na hora. Reative e ele volta.
4. **Alunos** (menu): inative um aluno (ele não entra mais), reative, e tente excluir um aluno com matrícula (o sistema recusa). Um aluno criado por engano, sem vínculo, tem o botão Excluir.
5. **Módulos e aulas**: com um aluno que já concluiu uma aula, o botão Excluir some e fica só Inativar. A aula inativa some para o aluno e o progresso é recalculado.
6. **Cupons** (menu): crie um cupom com período e/ou quantidade e escolha os cursos. A tela do cupom mostra a imagem pequena: clique para abrir em janela, baixe o PNG, copie o link, ou envie por e-mail a um lead.
7. **QR Code**: leia a imagem com o celular. Abre o curso com o aviso "Cupom ... guardado". O desconto aparece como prévia e passa a valer no pagamento (Fase 4).
8. **Registro de atividades** (menu): veja tudo que você fez, filtre por data, e-mail e ação.

Lembrete da regra central: login e senha não liberam curso. O acesso nasce de uma matrícula (pagamento aprovado, cortesia ou liberação manual do administrador).

## Como testar a Fase 2

1. Entre como administrador e abra **Cursos > Novo curso**. Preencha título, descrição, preço e tipo de acesso e marque "Publicado na vitrine".
2. Em **Módulos e aulas**, crie um módulo e uma aula, cole o link de um vídeo do YouTube e envie um PDF.
3. Em **Matrículas**, informe o e-mail e o nome de um aluno de teste. A senha provisória chega por e-mail e aparece uma vez na tela.
4. Entre como esse aluno: o curso aparece em **Meus cursos**, com a aula, o player, o download e o progresso.

## Testes e QA

`TEST_DATABASE_URL=postgres://... npm run qa` gera o `QA-RELATORIO.md`.

### Notas da 0.7.0
- **Não volte para a 0.6.x depois de subir esta versão**: o código antigo não entende arquivos no volume nem produtos digitais. Só avance.
- Arquivos do volume sem registro no banco vão para `/data/trash` e são apagados após 7 dias (protege contra restauração de um backup antigo do banco).
- Envios grandes dependem da velocidade de upload: 350 MB em 20 min exigem ~2,5 Mbps. O volume não entra no backup do banco.

## Como testar a 0.8.0
1. **Produto sem arquivos**: crie um produto digital marcando "Publicado". Deve recusar. Envie um arquivo e publique de novo: funciona. Remova o último arquivo de um produto com compradores: aparece o aviso.
2. **Limite de downloads**: entre como aluno com acesso ao produto e baixe o mesmo arquivo 3 vezes. Na 4ª, aparece "Pedir novo download". Envie um motivo. Como admin, abra *Pedidos de download* (menu) e libere ou negue; o aluno recebe o aviso na campainha. O limite (3) muda em *Configurações*.
3. **Avaliação do produto**: antes de baixar, o aluno não vê a avaliação; depois do primeiro download, vê. Marque o aceite, escreva um texto e envie. Em *Fórum e avaliações*, clique em *Publicar depoimento*. Abra a página pública do produto (sem login): o depoimento aparece com nome abreviado.
4. **Média de estrelas**: com 3 avaliações, aparece "★ 4,7" na vitrine e na página. Com menos de 3, não aparece.
5. **Aviso de novidade**: em *Compradores* (ou *Arquivos*) do produto, e em *Matrículas* do curso, escreva uma frase e envie. Vai para a campainha; só vai por e-mail se marcar a caixa.
6. **Certificados**: a tela do aluno não lista produtos digitais.

## Como testar a 2.6.2

Nada a instalar nem configurar. Sem migração. Teste em staging.

1. Abra o link de uma palestra e clique no **logo EvoLumen Corporate** no topo: abre `https://www.evolumen.com.br` na mesma aba.
2. Repita no checkout (*Adquira sua palestra*) e na tela de confirmação do pedido.
3. Confira que o logo do Academy, nas outras páginas, segue levando à vitrine.

## Como testar a 2.6.1

Sem migração. No Railway (staging e produção), crie `RESEND_CORP_NOTIFY_TO` com `comercial@evolumen.com.br` (vários: separe por vírgula).

1. Faça uma compra de palestra no simulador e aprove. O comercial recebe o e-mail *Nova palestra contratada*, com os dados da empresa, a modalidade e o valor.
2. Reembolse o pedido: o comercial recebe a cópia com o assunto começando por *[Cópia]*.
3. Confira que o rodapé dos e-mails de palestra não cita mais a Belle Planner.

## Como testar a 2.6.0

A migração 027 roda sozinha. Para os e-mails de palestra, configure no Railway (staging e depois produção) `RESEND_CORP_API_KEY`, `RESEND_CORP_FROM_EMAIL` e `RESEND_CORP_REPLY_TO`; sem elas, as palestras enviam pelo Resend comum. Teste em staging.

1. **Cursos e produtos** > **Novo cadastro** > **Evento e palestra**. Preencha nome, resumo, para quem é, o que a equipe leva, resultados esperados, valor online e valor presencial. Envie a capa. Marque **Publicada** e salve.
2. Na tela da palestra, copie o **Link de venda** e abra em janela anônima: a página tem o tema escuro dourado, os dois valores e o aviso do presencial. Confira que a palestra **não** aparece na página inicial.
3. Clique em **Adquira sua palestra**. Teste **Empresa (CNPJ)** e **Pessoa física (CPF)**; CNPJ ou CPF inválido é recusado.
4. Pague em teste (Pix ou cartão). A tela de confirmação aparece com o tema da palestra. O RH recebe o e-mail de confirmação (com o aviso, se presencial) e você recebe o e-mail com os dados da empresa e o aviso na campainha. Nenhuma conta de aluno é criada.
5. Em **Vendas**, filtre por **Modalidade**; abra o pedido para ver os dados da empresa e use **Cancelar palestra e reembolsar** para testar o reembolso (o comprador recebe e-mail).
6. Em **Financeiro**, filtre por **Eventos e palestras**.
7. Confira que cursos e produtos digitais seguem iguais (vitrine, checkout, promoção, cupom e e-mails do Academy).

## Como testar a 2.5.2

Nada a instalar nem configurar. A migração 026 roda sozinha. Teste em staging.

1. Deixe uma promoção do site no ar (ex.: Black Friday) e tenha um **cupom de afiliado** ativo.
2. No checkout de um produto em promoção, digite o cupom do afiliado: ele **fica no campo**, o preço continua o promocional e aparece o aviso *O desconto deste cupom não será aplicado porque existe uma promoção em vigor, mas a sua compra será registrada para quem o indicou: [primeiro nome]*. O link do afiliado com `?cupom=` mostra o mesmo aviso na página do produto.
3. Faça a compra de teste: em **Vendas** o pedido mostra *cupom de afiliado registrado, sem desconto*, e no painel do afiliado a venda entra normal, com a comissão em análise (mesmo percentual, sobre o valor pago).
4. Digite um **cupom da plataforma** (sem afiliado): a mensagem *não pode ser usado agora* continua igual.
5. Quando a promoção acabar, o mesmo cupom volta a dar desconto, mesmo para quem comprou durante a promoção (o cupom não foi gasto).
6. Em **Nova promoção** aparece **Avisar os afiliados por e-mail**, marcada. Ao salvar, os afiliados ativos com cupom em vigor recebem o e-mail padrão (quem pediu para não receber e-mails fica de fora). Desmarcada, nada é enviado e a tela da promoção ganha o botão *Enviar e-mail aos afiliados*; o e-mail sai uma vez só por promoção. Teste em staging com um afiliado seu.

## Como testar a 2.5.1

Nada a instalar nem configurar. Sem migração nova. Teste em staging.

1. Em **Cupons e promoções** > **Nova promoção**, marque **Tema Black Friday**, escolha o desconto (ex.: 50%), todos os produtos, início agora e fim em alguns minutos. Salve.
2. Abra a home: cabeçalho e cores escuros com dourado, faixa no topo, abertura **BLACK FRIDAY** com o desconto, contagem regressiva e a Lumen de óculos escuros. Nos cards aparece a faixa diagonal *Black Friday*, e na página do produto e no checkout aparecem a tag e o visual da campanha.
3. Confira no celular: nada corta nem rola de lado, e o botão *Aproveitar agora* leva à lista de produtos.
4. Quando a promoção terminar (ou você inativar), o site volta ao normal na hora. Uma promoção sem o tema (ex.: Janeiro Branco) continua só com faixa, tags e a Lumen avisando.
5. Dica: cadastre a Black Friday de 2026 com antecedência, com início em 27/11 às 00:00. Ela fica *Agendada* e começa sozinha.

## Como testar a 2.5.0

Nada a instalar nem configurar. A migração 025 roda sozinha. Teste primeiro em staging.

1. Em **Cupons e promoções**, clique **Nova promoção**. Informe nome (ex.: *Teste Janeiro*), 20%, início daqui a alguns minutos e fim amanhã, *Todos os produtos*. Salve.
2. Quando chegar o horário de início, abra a home: aparece a faixa *Estamos com preço promocional*, a Lumen na home, a tag nos cards e o preço riscado. Confira a página do produto e o checkout.
3. Digite um **cupom** (comum ou de afiliado) no checkout de um produto em promoção: o site avisa *Este cupom não pode ser usado agora porque o site está com preço promocional* e o cupom volta a valer quando a promoção acaba.
4. Crie outra promoção **só para um produto** no mesmo período: se ele já estiver em outra promoção ativa, o sistema bloqueia. Em *Valor fixo*, use um desconto maior que o preço de um produto barato: ele fica fora da promoção.
5. Faça uma compra de teste em promoção: o pedido mostra *promoção do site: nome*, e em *Financeiro* aparece **Vendas em promoção**. Comissão de afiliado continua com o mesmo percentual, sobre o valor pago.
6. **Inative** a promoção: o site volta ao normal na hora. Confira tudo também no celular.

## Como testar a 2.4.1

1. Pegue uma pessoa que seja **aluna do curso e afiliada** (o mesmo e-mail). Envie a ela um lembrete pelo curso (*Chamar quem não começou*).
2. Em *Afiliados* > **Reativar afiliados**, ela continua aparecendo como *Vai receber* (e *Último lembrete: nunca*). Envie: agora, nos afiliados, ela aparece como *Recebeu há menos de 10 dias*.
3. No curso, ela também continua bloqueada por 10 dias (lembrete de curso). Cada tipo respeita só o próprio prazo.

## Como testar a 2.4.0

Nada a instalar nem configurar. Migração 024 roda sozinha. Use um e-mail seu como aluno e como afiliado de teste.

1. **Alunos**: em *Matrículas* de um curso, clique em **Chamar quem não começou**. Troque entre *Nunca entrou* e *Parado há mais de 7/14/30 dias*: a lista e os números mudam. Quem já recebeu há menos de 10 dias ou se descadastrou aparece desabilitado.
2. Desmarque uma pessoa, edite o texto e clique **Enviar e-mail de teste para mim**: o e-mail chega só para você, com *[TESTE]* no assunto e o link de descadastro no fim.
3. Clique **Revisar e enviar**: a tela de confirmação mostra o total, os desmarcados e os pulados. Confirme: o aluno recebe o e-mail e um aviso na campainha. Clique de novo no botão (ou recarregue): não envia duas vezes.
4. Tente enviar de novo para a mesma pessoa: ela aparece como *Recebeu há menos de 10 dias* e é pulada.
5. No e-mail, clique em **Não quero mais receber lembretes**: abre uma página pedindo confirmação (só o botão descadastra). Depois, a pessoa aparece como *Pediu para não receber*. Teste *Voltar a receber lembretes*.
6. **Afiliados**: em *Afiliados*, clique **Reativar afiliados**. Teste *Nunca vendeu* e *Sem vender há mais de 30/60/90 dias*. O e-mail leva o cupom e o link de divulgação do afiliado. Afiliado inativo não entra.
7. Confira no celular que as telas não cortam nem rolam de lado.

## Como testar a 2.3.1

1. Abra qualquer curso no painel (Dados, Módulos e aulas, Avaliações, Atividades, Matrículas): no canto direito da linha das abas há dois quadradinhos, um **olho** e um **capelo**, sem quebrar para a segunda linha.
2. Passe o mouse (ou use Tab) sobre cada um: o quadrado fica âmbar e aparece *Ver página* ou *Ver como aluno*. Clique: abre em nova aba.
3. Confira no celular: os ícones continuam visíveis e a barra não rola de lado.

## Como testar a 2.3.0

Nada a instalar nem configurar. Migração 023 roda sozinha.

1. **Nada mudou para o que já existe**: abra qualquer aula de um curso atual. Continua com *Marcar como concluída*. No cadastro da aula (Módulos e aulas) aparece a nova opção **Atividade complementar**, desmarcada.
2. **Cadastro**: marque *Atividade complementar* numa aula e salve. Marcar junto com *Aula bônus* é recusado. Num módulo com **quiz ativo**, é recusado também (e criar quiz em módulo com atividade). Se algum aluno já tinha avançado além da aula, a mensagem diz quantos ficam bloqueados.
3. **Aluno**: na aula da atividade não há *Marcar como concluída*. Tente enviar um link `http://`, ou 6 links: aparece erro e os campos ficam preenchidos. Envie 1 a 5 links `https://`: *Aguardando aprovação*. As aulas seguintes, a prova final e o certificado ficam bloqueados (cadeado na lista).
4. **Professor**: a campainha avisa o envio e abre direto a avaliação; o **Dashboard** mostra o cartão *N atividades aguardando sua avaliação*; a aba **Atividades** do curso mostra a lista e o histórico (25 por vez, botão *Carregar mais 25*). Abra os links (nova aba).
5. **Avaliar**: sem nota em Aprovado/Não aprovado ou sem resumo é recusado. Teste **Ajustes necessários** (nota opcional): o aluno recebe e-mail + campainha, vê o resumo e reenvia. Depois **Aprovado** com nota `8,5`: as próximas aulas liberam e o aluno vê *Aprovada · nota 8,5*.
6. **Não aprovado**: o aluno fica bloqueado e não consegue reenviar. Em *Avaliar* use **Reabrir para novo envio**.
7. **Dispensar**: na aba *Atividades*, em *Dispensar atividade*, informe o motivo. O aluno vê *Atividade dispensada pelo professor*, sem nota, e avança.
8. Confira no celular que as telas não cortam nem rolam de lado.

## Como testar a 2.2.0

Pré-requisito: `ANALYTICS_ENABLED=1` no ambiente e algumas visitas já medidas (plataforma e landing).

1. Entre como administrador. No **Dashboard** aparece o cartão *Quer entender de onde vêm as visitas…* com o botão **EvoLumen Analytics**. Clique.
2. Na tela, confira os números de hoje contra `/admin/analytics/verificacao` (link no rodapé da tela). Troque entre **7, 30 e 90 dias** e entre **Todos os sites, Plataforma e Landings**: os números mudam.
3. Em outra aba anônima, visite a landing com `?cupom=SEU-CUPOM&origem=instagram`, abra o curso e o checkout. Volte à tela: a visita aparece em *De onde vêm* (Instagram), no *Funil* e em *Landings e afiliados*.
4. Faça uma compra de teste (simulador no staging) pelo mesmo navegador: o funil mostra *Pedido criado* e *Compra aprovada*, e o cupom soma 1 compra.
5. *Alunos na plataforma* e *Faixa etária* usam o último acesso e a data de nascimento dos alunos.
6. Clique em **← Voltar para o dashboard**. Confira no celular que a tela não corta nem rola de lado.

## Como testar a 2.1.0

Pré-requisito: `ANALYTICS_ENABLED=1` no staging (a faixa só aparece com a medição ligada). Nada a instalar.

1. Em aba anônima, abra o site: aparece a faixa de aviso embaixo. Clique em *Saiba mais* e leia a página **Aviso de Privacidade e Cookies** (confira o texto: é um rascunho para você revisar).
2. Clique em *Entendi*: a faixa some e não volta ao navegar nem ao recarregar.
3. Em outra aba anônima, clique em *Não quero ser medido*. Navegue por algumas páginas e confira em `/admin/analytics/verificacao` que **nenhuma visita nova** sua aparece.
4. Na página do Aviso, o quadro mostra o seu estado e só o botão que faz sentido (*Não quero ser medido* ou *Permitir a medição*). Recusar apaga também as visitas já registradas daquele navegador.
5. Rodapé: o link *Cookies* aparece em todas as páginas e leva ao Aviso.
6. Entre como administrador: o painel não mostra a faixa.
7. Abra `docs/analytics-landing.md` e passe o conteúdo à IA da landing (linha do script no modelo-mestre e texto do rodapé).
8. Se tudo estiver certo, a coleta já pode ser ligada em produção (`ANALYTICS_ENABLED=1`).

## Como testar a 2.0.0

Esta etapa só coleta; a tela com os números vem na 2.2.0. **Mantenha desligada em produção até a 2.1.0** (aviso de cookies).

1. Rode `npm install` (entra o `geoip-lite`, cerca de 150 MB) e publique em *staging*.
2. No Railway (staging), crie a variável `ANALYTICS_ENABLED=1`. Para as landings, `ANALYTICS_ORIGINS=https://masterclass.ericktorritezi.com.br` (várias, separadas por vírgula). Reinicie.
3. Em uma aba anônima, abra a página inicial, um curso e o checkout do staging, com outro aparelho/celular se puder.
4. Entre como administrador e abra `/admin/analytics/verificacao`: deve mostrar *Medição ligada*, os contadores de hoje e as últimas visitas com origem, aparelho e localização.
5. Abra `/cursos/cur-masterclass?o=instagram` e confira a origem "instagram". Faça uma compra de teste pelo simulador e confirme que ela aparece ligada à visita.
6. Ative "Não rastrear" no navegador, abra o site e confira que nada novo aparece.
7. Suas visitas como administrador não são contadas.
8. Abra a tela de redefinir senha e confira, na verificação, que o caminho aparece como `/redefinir-senha/:token` (sem o código).

## Como testar a 1.9.0
1. Entre como administrador, abra **Afiliados** e clique em um afiliado que tenha valor em **Em carência**. Ao lado da etiqueta *Ativo* aparece **Liberar carência** (sem valor em carência, o botão não aparece).
2. Clique: a janela mostra o valor e o número de vendas. Em **Cancelar** nada acontece.
3. Clique em **Liberar agora**. O aviso verde confirma; *Em carência* zera e o valor passa para *Liberada* e *Saldo a repassar*.
4. Em *Vendas e comissões*, as vendas liberadas mostram "liberada antecipadamente em dd/mm". Registre um repasse como de costume.
5. Venda com **reembolso em análise** continua em análise. Se o afiliado já tem painel, ele recebe o aviso "Comissão liberada".
6. Aluno e visitante não conseguem executar a ação.

## Como testar a 1.8.0
1. Entre como administrador e abra **Afiliados**. Ao lado de *Novo afiliado* há o botão **Simulação**.
2. Na janela, informe o **valor do produto** (ex.: 249,90), o **desconto do cupom** em % (ex.: 10) e o **percentual do afiliado** (ex.: 20).
3. Confira: valor com desconto R$ 224,91; comissão R$ 44,98; valor do produto para a plataforma R$ 179,93 (80,0% do valor pago).
4. Mude o percentual do afiliado e veja o valor da plataforma mudar na hora. Percentual acima de 100 mostra um aviso.
5. Feche e confirme que nada foi gravado: nenhum afiliado, cupom ou venda novo. Aluno ou visitante não veem o botão.

## Como testar a 1.7.0
1. **Onde fica**: abra **Cursos e produtos**, escolha um curso e entre na aba **Matrículas**. O acompanhamento aparece no topo; *Avisar alunos* e *Liberar acesso* continuam logo abaixo.
2. **Indicadores**: Matriculados, Em andamento, Parados há mais de X dias, Concluíram as aulas e Progresso médio (contam só matrículas vigentes).
3. **Parado**: no seletor *Parado há mais de* escolha 3, 7, 14 ou 30 dias e toque em *Aplicar*. O padrão é 7.
4. **Buscar e filtrar**: digite nome ou e-mail e use os botões Todos, Em andamento, Parados, Não começaram e Concluídos.
5. **Lista**: cada aluno mostra a barra "N de TOTAL aulas · P%", a última aula concluída com "há X dias" e a situação. Matrículas canceladas ou vencidas aparecem como *Cancelada* ou *Expirada* (em *Todos*).
6. **Detalhe**: toque em *Ver progresso*. Veja módulo a módulo as aulas concluídas (com data e hora), as em andamento (% assistido), as não iniciadas, aulas bônus marcadas como "não conta", quizzes, prova final e certificado.
7. **Nada muda para o aluno**: a tela só consulta. Cancelar, reativar e excluir seguem funcionando na lista.

## Como testar a 1.6.0
1. **Menu**: no painel do administrador, abra **Lead Parceiros** (abaixo de *Afiliados*). O rodapé da plataforma mostra *Versão 1.3*.
2. **Cadastrar**: toque em *+ Novo lead*, informe o nome, o perfil (Afiliado ou Divulgador) e o mês de entrada. O card aparece em **Início**.
3. **Mover**: no computador, arraste o card para outra coluna. Em qualquer tela, use *Mover para…* no próprio card. Os contadores das colunas e o resumo do topo mudam na hora.
4. **Celular**: as etapas aparecem como lista; toque no título de uma etapa para recolher ou abrir.
5. **Editar**: em *Editar*, no card, corrija nome, perfil ou mês de entrada.
6. **Médias**: depois de alguns movimentos, veja **Tempo médio entre etapas** (em horas, com o número de leads de cada média) e **Tempo por lead**. Para o tempo sair correto, cadastre o lead em *Início* e vá movendo.
7. **Isolamento**: mover um lead para *Parceiro confirmado* não cria afiliado, cupom, acesso nem usuário. Cada movimento aparece em *Registro de atividades*.

## Como testar a 1.5.0
1. **CPF**: confirme que o seu cadastro de administrador tem CPF (Minha conta). É ele que sai no recibo.
2. **Cadastro**: em *Afiliados > Novo afiliado* (ou abrindo um existente), veja *Dados para o repasse*. Escolha *Chave Pix* e preencha a chave; salve. Em outro afiliado, escolha *Conta bancária* e preencha banco, agência e conta. Se escolher uma opção e deixar os campos vazios, o sistema avisa.
3. **Repasse**: em um afiliado com Pix, registre um repasse (ex.: R$ 150,20). Na linha do repasse, clique em *Baixar recibo*. Confira: papel timbrado, número, valor e valor por extenso, *Paraná, <data do repasse>*, a chave Pix, o nome do afiliado e, no rodapé, seu nome, CPF e assinatura.
4. **Conta bancária**: repita com o afiliado de conta: o recibo traz banco, agência e conta, e nada de Pix.
5. **Destino congelado**: troque o Pix do afiliado e baixe o recibo do repasse anterior: continua com o Pix antigo. Um repasse novo já sai com o novo.
6. **Sem destino**: em um afiliado sem Pix nem conta, o recibo sai normalmente, sem o trecho do destino.
7. **Anular**: anule um repasse: o botão some e o recibo deixa de ser gerado.
8. **Painel do afiliado**: entre como afiliado: em *Repasses recebidos* há *Baixar recibo* só nos repasses dele.

## Como testar a 1.4.0
1. **Página do método**: abra `/metodo-epi` (sem login). Confira o selo, a arte, os três momentos (Escuta, Pausa, Integração) e a leitura confortável no celular, sem rolagem lateral.
2. **Menu**: na landing, o item **Método EPI** aparece no menu superior (e no menu do celular) e abre a página. O rodapé também tem o link.
3. **Página do curso**: abra um curso à venda. Logo abaixo da caixa de valor/matrícula aparece o selo; ao tocar, vai para `/metodo-epi`. Em um produto digital (download) o selo não aparece.
4. **Área do aluno**: entre como aluno matriculado. O selo aparece na página do curso e ao lado da lista de aulas.
5. **Certificado**: em *Cursos > (curso) > Certificado*, use a prévia/PDF de teste. O selo fica à esquerda da assinatura, acima do *Emitido em*, e o texto cita o Método EPI. Se um curso tem texto próprio, ele continua valendo; para usar o novo padrão, apague o texto próprio do curso.

## Como testar a 1.3.0
1. Entre como administrador em *Configurações*. Na tabela *Situação do sistema*, logo abaixo de *Endereço do site*, está **Endereço do painel** (`.../painel/<chave longa>`). Toque em **Copiar** e em **Abrir**: o painel abre em outra aba.
2. No painel, confira: relógio de Brasília, contagem de 30 s e a barra; ao zerar, os números atualizam sozinhos (um aviso *SEM CONEXÃO* aparece se a rede cair). Faça uma compra no simulador e espere a atualização: a venda entra em *Quem comprou* com brilho, e a Lumen comenta.
3. Filtros: *Total acumulado* (padrão), *Este mês*, *7 dias*, *Hoje* e *Escolher período* (de/até). Fora do total, cada cartão mostra *acumulado:* ao lado.
4. **Quem está acessando**: abra a plataforma como aluno em outra aba; em até 5 minutos ele aparece como *online* (o sistema só registra a presença a cada 5 min). Se ele estiver vendo aula, aparece o curso.
5. **Privacidade**: confira que só aparecem nomes como *Maria S.*, sem e-mail, telefone, CPF ou número de pedido.
6. **Atualizar**: em *Configurações*, toque em **Atualizar** e confirme. O link antigo passa a dar 404 (o painel aberto mostra *LINK DESATIVADO*), e o novo funciona. Tente alterar um caractere da chave: 404.
7. No celular, abra o link e confira que não há rolagem lateral (o gráfico rola dentro do próprio cartão).

**Dica**: guarde o link nos favoritos do navegador ou do celular. Quem tem o link vê o painel, então não compartilhe; se suspeitar de vazamento, use **Atualizar**.

## Como testar a 1.2.1
1. Abra a página inicial e role até *Quem criou a EvoLumen*. Abaixo das siglas aparece o link *Saiba mais sobre o psicoterapeuta Erick Torritezi →*.
2. Clique: o seu site abre em **nova aba** e a EvoLumen continua aberta na aba anterior. Confira também no celular.

## Como testar a 1.2.0
**Convite e primeiro acesso**
1. Em *Afiliados*, abra um afiliado ativo (com um e-mail seu de teste) e clique em **Convidar** no card *Acesso ao painel*. Chega um e-mail com login e senha provisória. Clique de novo antes de ele entrar: sai uma senha nova e a anterior deixa de valer.
2. Entre com a senha provisória: o sistema pede para criar a sua senha e, com o Termo de afiliados publicado, para aceitá-lo. Depois cai direto em `/afiliado`. O card passa a mostrar *Já entrou no painel* e o aceite do Termo (versão e data).
3. Convide um e-mail que já é de **aluno**: nenhuma senha nova, a pessoa recebe um aviso e o menu *Afiliado* aparece ao lado de *Meus produtos*. Convidar o e-mail de um administrador ou de uma conta bloqueada é recusado com explicação.

**Painel (entre como afiliado)**
4. Confira: seus cupons com *Copiar link* e *Baixar imagem*; as vendas com o comprador abreviado (ex.: *Fernanda P.*); os cartões *Em carência*, *Liberada*, *Paga* e *Saldo*. Nada de e-mail, telefone, CPF, número do pedido ou observação interna.
5. Faça uma compra com o cupom no simulador. Ela entra em carência com os dias que faltam. Registre um repasse no admin: ele aparece no painel (sem a observação) e chega um aviso no sino e um e-mail.
6. Passados os 7 dias, a comissão liberada gera o aviso *Comissão liberada* (uma vez só; reembolso aberto ou cancelado não avisa; vendas liberadas antes do convite não avisam).

**Isolamento**
7. Como afiliado puro, tente abrir `/admin` e um curso que você não comprou: não entra. Como aluno comum, `/afiliado` dá 404. Na imagem do cupom de outro afiliado, 404.

**LGPD e reset**
8. Em *LGPD*, a exportação de um afiliado inclui cadastro, comissões e repasses; ao anonimizar, o cadastro vira *Afiliado removido* e os valores ficam. No *Reset de lançamento*, a conta de teste do afiliado é apagada e o cadastro dele continua, pronto para novo convite.

**Textos legais (decisão sua)**: o *Termo do Programa de Afiliados* continua **rascunho** em produção; só passa a ser exigido do afiliado quando você publicar. Para que todos aceitem de novo uma única vez, publique o termo junto com a Política de privacidade. Sugestão de parágrafo para a Política (cole no rascunho e passe pelo Jurídico):

> *Programa de afiliados.* Se você participa do nosso Programa de Afiliados, tratamos seu nome, e-mail, telefone, as vendas feitas com seus cupons e os valores de comissão e de repasse para operar o programa, calcular e pagar comissões, cumprir obrigações legais e fiscais e prevenir fraudes. No painel do afiliado, o comprador aparece só com o primeiro nome e a inicial do sobrenome; nunca mostramos e-mail, telefone ou CPF dos compradores. Guardamos os registros do programa por 5 anos. Você pode pedir acesso, correção ou exclusão pelos canais de privacidade; valores já calculados ou pagos podem ser mantidos pelo prazo legal.

## Como testar a 1.1.2
**Instagram**
1. No Instagram, abra o seu reel, toque nos três pontinhos > *Incorporar* > *Copiar código*.
2. Em *Cursos e produtos* > o curso > *Conteúdo*, abra uma aula e cole o código inteiro em *Vídeo do Instagram*. Salve. O campo passa a mostrar só o endereço (`instagram.com/reel/...`). Teste também colar só o link, e um link que não seja do Instagram (deve recusar). Com YouTube e Instagram preenchidos juntos, deve recusar.
3. Entre como aluno (ou como admin) na aula: aparece o cartão *Este vídeo está no Instagram*. Nada do Instagram carrega antes de clicar. Clique em **Carregar vídeo**: o reel aparece no tamanho do celular. Confira *Abrir no Instagram* abaixo.
4. **Este é o único passo que não consegui testar de dentro do sistema** (o ambiente de testes não alcança o Instagram): se o vídeo não aparecer em staging, me envie uma captura da tela e o que aparece no console do navegador. Se o post for apagado ou estiver privado, o aluno vê o aviso e o link.
5. Marque *Concluída*: conta no percentual, como uma aula normal.

**Bônus**
6. Em outra aula, marque **Aula bônus** e salve. Para o aluno aparece o selo *Bônus* e o aviso *não conta para o seu percentual nem para o certificado*. O percentual do curso não muda ao concluir o bônus.
7. **Última aula**: em um curso com prova final, deixe uma aula do Instagram por último e tente publicar: o sistema recusa e explica. Marque essa aula como bônus (ou ponha uma aula do YouTube por último): publica.
8. **Copiar** o curso: as aulas do Instagram e a marca de bônus vêm junto.

**Privacidade**: em *Textos legais*, a Política de privacidade tem um **rascunho** novo com o parágrafo sobre os vídeos do Instagram. Revise (e mostre ao seu jurídico) e publique quando quiser; os alunos aceitam de novo só nessa hora.

## Como testar a 1.1.1
**Afiliados**
1. **Cadastro**: em *Afiliados* > *Novo afiliado*, cadastre nome, e-mail e telefone. Tente repetir o e-mail: deve recusar.
2. **Cupom**: em *Cupons* > *Novo cupom*, escolha o afiliado e o % de comissão (ex.: 10). Crie. Cupom sem afiliado continua funcionando como antes.
3. **Venda**: em staging, compre um produto com o cupom (Pix simulado) e aprove em *Simulador*. Em *Afiliados* > abrir o afiliado, a venda aparece **Em carência** com *falta 7 dias para liberar* e o valor da comissão (percentual sobre o valor pago, já com o desconto do cupom).
4. **Reembolso**: reembolse essa venda: a comissão vira **Cancelada** e sai do saldo.
5. **Repasse**: lance um repasse (*Registrar repasse*) com valor e data; o histórico mostra quem lançou e quando. Anule com motivo: o valor volta ao saldo e o lançamento fica no histórico, riscado. Como a carência dura 7 dias, o saldo liberado só aparece depois desse prazo.
6. **Compra própria**: compre com o e-mail do próprio afiliado: não gera comissão.
7. **CSV**: *Baixar CSV* na tela do afiliado e *Baixar todas as vendas* no cockpit. Abra no Excel.
8. **Termo de afiliados**: em *Textos legais* aparece o *Termo do Programa de Afiliados* como **Rascunho**. Nenhum aluno é obrigado a aceitar nada novo.

**Tentativas**
9. Com um aluno de teste, erre as 3 tentativas de um quiz: o sino do **admin** mostra *esgotou as tentativas*. Ao tocar, abre a tela do aluno com o campo *Liberar tentativas*.
10. Digite 2 e toque em *Liberar*: o sino do aluno mostra *Mais 2 tentativas foram liberadas para você*, chega o e-mail e o aviso do admin fica cinza. Valores fora de 1 a 10 são recusados.
11. Repita na prova final.

**Reset de lançamento**: a prévia passa a mostrar *Comissões de afiliado* e o reset também as apaga. Afiliados e cupons ficam.

## Como testar a 1.1.0
1. **Descrição antiga**: abra um curso ou produto já cadastrado na vitrine: a descrição aparece como antes. No cadastro, o editor abre com o mesmo texto em parágrafos.
2. **Formatar**: em *Cursos e produtos*, edite um item. Na *Descrição completa* use *Título*, *Subtítulo*, *• Lista*, *N* (negrito) e *Link*. Salve e abra a página pública do produto: deve aparecer igual.
3. **Colar do Word ou Google Docs**: cole um texto com títulos e listas: a formatação vem limpa (sem cores nem fontes estranhas).
4. **Duplicar**: duplique o item: a cópia vem com a descrição formatada.
5. **Textos legais**: abra um rascunho em *Textos legais*: o editor continua igual.

## Como testar a 1.0.0
1. **Versão**: no rodapé e em *Dashboard* aparece 1.0.
2. **Checklist**: em *Lançamento*, todos os itens verdes. O reset deve estar **desligado** (`ALLOW_LAUNCH_RESET` removida).
3. **Preço real**: o produto publicado com o preço de venda (o item *Preço de lançamento* do checklist fica verde).
4. **Última conferência**: abra a página inicial em janela anônima, abra o produto e veja o botão de compra com o preço real. Não precisa comprar.

## Como testar a 0.9.0
1. **Textos**: abra a página inicial e as perguntas frequentes: agora falam em *produtos* (cursos e produtos digitais). Confira também o menu (*Produtos*, *Meus produtos*) e a Ajuda.
2. **Checklist**: em *Lançamento* (menu do administrador), veja o que está verde, amarelo ou vermelho. Os itens são verificados sozinhos.
3. **Reset desligado** (padrão): a tela explica como ligar e não permite apagar nada.
4. **Reset** (só quando for limpar os testes): no Railway, crie `ALLOW_LAUNCH_RESET=1` e espere o deploy. Em *Lançamento*, cole os e-mails das contas de teste e toque em *Ver prévia*. Confira as contagens (o aviso de pedidos aprovados lembra de reembolsar antes). Digite a frase pedida e a sua senha e confirme. Depois **remova a variável** `ALLOW_LAUNCH_RESET`.
5. **Conferência**: em *Alunos* as contas sumiram; em *Vendas* e no *Cockpit financeiro* os pedidos de teste sumiram; produtos, textos legais e configurações continuam; em *Registro de atividades* aparece só "launch_reset" com contagens.

## Como testar a 0.8.1
1. **Dashboard**: o cartão *Saúde do sistema* mostra banco, e-mail, pagamento, volume, tarefas automáticas e tempo de resposta (o tempo e as tarefas só aparecem depois de alguns acessos e da primeira hora). Abaixo, vendas do mês, pendências (cada uma leva à tela certa) e atalhos.
2. **Duplicar**: em *Cursos e produtos*, clique em *Duplicar* num produto com arquivos. O formulário vem preenchido e o endereço vazio. Salve com a caixa marcada: a cópia vem como rascunho com os mesmos arquivos. Repita com um curso: módulos, aulas e anexos vêm; provas não.
3. **Caixas de seleção**: abra *Configurações*, *Novo produto* (publicado / destacar), o Perfil e uma avaliação (aceite) e confira o alinhamento com o texto.
4. **Aniversário**: no Perfil do aluno, o campo diz só "Opcional.".
