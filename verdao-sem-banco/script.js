const form = document.querySelector('#cadastro');
const saida = document.querySelector('#impressao');
const grupos = [
  ['1. Dados da instituição', [['instituicao','Nome da instituição'],['cnpj','CNPJ'],['endereco','Endereço completo'],['cep','CEP'],['bairro','Bairro'],['municipio','Município'],['telefone','Telefone fixo'],['whatsapp','Celular/WhatsApp'],['email','E-mail']]],
  ['2. Responsável legal', [['responsavel','Nome completo'],['cargo','Cargo/função'],['cpfResponsavel','CPF'],['foneResponsavel','Telefone/WhatsApp'],['emailResponsavel','E-mail']]],
  ['3. Representante para retirada das doações', [['representante','Nome completo'],['cpfRepresentante','CPF'],['foneRepresentante','Telefone/WhatsApp'],['vinculo','Vínculo com a instituição']]],
  ['4. Informações sobre a atividade da instituição', [['tipo','Tipo'],['quantidade','Pessoas beneficiadas'],['frequencia','Frequência'],['dias','Dias preferenciais'],['publico','Público beneficiado'],['observacoes','Observações']]],
];
function linha(rotulo,valor){const p=document.createElement('p');p.className='linha';const b=document.createElement('strong');b.textContent=rotulo+': ';p.append(b,document.createTextNode(valor||'—'));return p;}
form.addEventListener('submit', e=>{
  e.preventDefault();
  if(!form.reportValidity())return;
  const dados=new FormData(form);
  saida.replaceChildren();
  const titulo=document.createElement('h1');titulo.textContent='Grupo Verdão — Recadastramento de Instituições Beneficiadas';saida.append(titulo);
  const subtitulo=document.createElement('p');subtitulo.textContent='Programa de Doação de Frutas e Verduras';saida.append(subtitulo);
  grupos.forEach(([cabecalho,campos])=>{const h=document.createElement('h2');h.textContent=cabecalho;saida.append(h);campos.forEach(([id,rotulo])=>saida.append(linha(rotulo,String(dados.get(id)||''))))});
  const d=document.createElement('h2');d.textContent='5. Declaração';saida.append(d);
  const texto=document.createElement('p');texto.textContent='Declaro que as informações acima são verdadeiras e que a instituição está ciente de que as doações recebidas serão utilizadas exclusivamente para fins sociais e sem fins lucrativos, conforme diretrizes do Grupo Verdão.';saida.append(texto);
  const a=document.createElement('div');a.className='assinatura';const traco=document.createElement('div');a.append(traco,document.createTextNode('Assinatura do responsável legal'));saida.append(a);
  saida.append(linha('Data',new Date().toLocaleDateString('pt-BR')));
  window.print();
});
