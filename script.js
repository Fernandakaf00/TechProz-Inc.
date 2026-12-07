const politicas=[
{t:"Técnica",n:"Senhas seguras",r:["Mínimo de 12 caracteres, com letras, números e símbolos.","Proibido reutilizar senhas entre sistemas ou usar dados pessoais.","Gerenciador de senhas corporativo obrigatório.","Troca imediata se houver suspeita de vazamento."],j:"Senhas fracas ou repetidas são a porta de entrada mais comum. Tamanho pesa mais que complexidade, e o gerenciador elimina a necessidade de memorizar ou anotar senhas."},
{t:"Técnica",n:"Autenticação de dois fatores (2FA)",r:["Obrigatória em e-mail, VPN, nuvem, repositórios e painéis de administração.","Preferir aplicativo autenticador ou chave física, e não SMS.","Contas de administrador exigem chave física."],j:"Mesmo que a senha seja roubada, o invasor não entra sem o segundo fator. É um dos controles de melhor custo-benefício contra roubo de credenciais."},
{t:"Técnica",n:"Criptografia",r:["Dados em trânsito: TLS 1.2 ou superior em todas as conexões.","Dados armazenados: AES-256 em servidores, bancos de dados e backups.","Discos de notebooks e celulares totalmente criptografados.","Chaves guardadas em cofre próprio, separadas dos dados."],j:"Se um invasor ou ladrão obtiver os arquivos, eles ficam ilegíveis. Também ajuda a cumprir a LGPD no tratamento de dados de clientes."},
{t:"Organizacional",n:"Controle de acesso",r:["Privilégio mínimo: acesso apenas ao necessário para a função.","Perfis por cargo (RBAC) e revisão de permissões a cada trimestre.","Contas desativadas no mesmo dia do desligamento.","Registro (log) de acessos a dados de clientes e projetos."],j:"Limita o estrago quando uma conta é comprometida e impede que um invasor circule livremente pela rede. Os logs permitem investigar o que aconteceu."},
{t:"Técnica",n:"Backups regulares",r:["Regra 3-2-1: 3 cópias, 2 mídias diferentes, 1 fora da empresa.","Backup diário de dados críticos e semanal completo.","Pelo menos uma cópia imutável ou desconectada da rede.","Teste de restauração a cada trimestre."],j:"Garante a recuperação em caso de ransomware, falha ou erro humano. Backup que nunca foi testado não é garantia, por isso o teste periódico."},
{t:"Humana",n:"Treinamento e conscientização",r:["Treinamento na admissão e reciclagem anual obrigatória.","Simulações de phishing a cada trimestre.","Canal fácil para reportar e-mails suspeitos, sem punição por avisar.","Conteúdo extra para quem lida com dados sensíveis."],j:"A maioria dos ataques explora pessoas, não máquinas. Colaboradores treinados viram uma camada de detecção, e a cultura sem culpa incentiva o relato rápido."},
{t:"Organizacional",n:"Dispositivos corporativos",r:["Antivírus/EDR, firewall e atualizações automáticas ativos.","Instalação de software apenas pela TI.","Bloqueio automático de tela em 5 minutos.","Perda ou roubo deve ser comunicado em até 1 hora, com bloqueio remoto."],j:"Equipamentos padronizados são mais fáceis de proteger e monitorar. O aviso rápido de perda permite apagar os dados antes que alguém acesse."},
{t:"Organizacional",n:"Dispositivos pessoais (BYOD)",r:["Uso permitido somente após cadastro e aprovação da TI.","Exigir senha ou biometria, criptografia e sistema atualizado.","Dados da empresa acessados por aplicativos gerenciados, sem salvar arquivos localmente.","A empresa pode apagar apenas os dados corporativos em caso de risco."],j:"Dispositivos pessoais têm menos controle e mais riscos (apps duvidosos, redes abertas). A separação protege os dados da empresa sem invadir a privacidade do colaborador."},
{t:"Técnica",n:"Rede e monitoramento",r:["VPN obrigatória para trabalho remoto.","Rede de visitantes separada da rede interna.","Monitoramento contínuo de logs e alertas de acessos anormais.","Correções críticas de segurança aplicadas em até 7 dias."],j:"Foi o monitoramento que permite perceber tentativas como a que ocorreu. Segmentar a rede impede que uma falha se espalhe, e atualizar rápido fecha brechas conhecidas."}
];
const passos=["Identificar e avisar a equipe de segurança imediatamente.","Isolar o equipamento ou a conta afetada, sem desligar o aparelho se possível.","Preservar logs e evidências para a investigação.","Eliminar a causa, restaurar os sistemas a partir de backup limpo e trocar credenciais.","Comunicar clientes e a ANPD quando houver dados pessoais envolvidos, conforme a LGPD.","Registrar as lições aprendidas e atualizar esta política."];
const secoes=[["escopo","Escopo"],["politicas","Políticas"],["senha","Teste de senha"],["incidente","Incidentes"],["justificativa","Justificativas"]];
const $=s=>document.querySelector(s);
$("#menu").innerHTML=secoes.map(([id,n])=>`<a href="#${id}">${n}</a>`).join("");
$("#passos").innerHTML=passos.map(p=>`<li>${p}</li>`).join("");
const tipos=["Todas",...new Set(politicas.map(p=>p.t))];let filtro="Todas";
function lista(){
 $("#filtros").innerHTML=tipos.map(t=>`<button aria-pressed="${t===filtro}" data-t="${t}">${t}</button>`).join("");
 $("#lista").innerHTML=politicas.filter(p=>filtro==="Todas"||p.t===filtro).map(p=>`<details data-t="${p.t}"><summary>${p.n}<small>${p.t}</small></summary><div class="corpo"><div><h3>O que fazer</h3><ul>${p.r.map(r=>`<li>${r}</li>`).join("")}</ul></div><div><h3>Por que essa escolha</h3><p>${p.j}</p></div></div></details>`).join("");
}
$("#filtros").addEventListener("click",e=>{const b=e.target.closest("button");if(b){filtro=b.dataset.t;lista();}});
lista();
const regras=[["12 ou mais caracteres",s=>s.length>=12],["Letra minúscula e maiúscula",s=>/[a-z]/.test(s)&&/[A-Z]/.test(s)],["Pelo menos um número",s=>/\d/.test(s)],["Pelo menos um símbolo",s=>/[^A-Za-z0-9]/.test(s)],["Sem sequências óbvias (123, abc, senha, qwerty)",s=>!/(?:123|abc|senha|password|qwerty|admin)|(.)\1\1/i.test(s)]];
const niveis=[["Muito fraca","#b3261e"],["Fraca","#c4620a"],["Razoável","#c4620a"],["Boa","#2a7d3f"],["Forte","#2a7d3f"],["Aprovada pela política","#2a7d3f"]];
function avalia(){
 const s=$("#pw").value;const r=regras.map(([n,f])=>[n,s&&f(s)]);const ok=r.filter(x=>x[1]).length;
 $("#criterios").innerHTML=r.map(([n,v])=>`<li class="${v?"ok":""}">${n}</li>`).join("");
 const [txt,cor]=niveis[ok];$("#fill").style.width=(s?ok/5*100:0)+"%";$("#fill").style.background=cor;
 $("#nivel").textContent=s?txt:"Digite para avaliar.";
}
$("#pw").addEventListener("input",avalia);avalia();
const links=[...document.querySelectorAll("nav a")];
const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle("ativo",a.getAttribute("href")==="#"+e.target.id))}),{rootMargin:"-40% 0px -55% 0px"});
secoes.forEach(([id])=>obs.observe(document.getElementById(id)));
