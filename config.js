/* ============================================================================
   DRA. JÉSSICA TELLES — PRÉ-CONSULTA ONLINE · arquivo de configuração
   ----------------------------------------------------------------------------
   Este é o ÚNICO arquivo que precisa ser editado no dia a dia.
   Altere apenas o que está entre aspas.
   ========================================================================== */
window.PRE_CONFIG = {

  // Robô (Apps Script "Pré-consulta Dra. Jéssica Telles", conta contato.mediblues@gmail.com)
  // que recebe a ficha e manda o resumo para jessctelles@hotmail.com.
  // URL do robô (Google Apps Script) que recebe a ficha e manda o resumo por
  // e-mail para a Dra. Jéssica. Passo a passo no LEIA-ME.md.
  // Enquanto estiver vazio, a página funciona em MODO DE TESTE (não envia nada).
  endpointUrl: "https://script.google.com/macros/s/AKfycbxmVljI57UI3yTqpy0-xmercM26yNKXHe464Qttbo7ZtRO3Sqk4T15eaQ7jO262BgPe/exec",

  // Senha simples entre o site e o robô. Precisa ser IGUAL à WRITE_KEY do Code.gs.
  writeKey: "jessica-pre-2026",

  doctorName:  "Dra. Jéssica Telles",
  doctorShort: "Dra. Jéssica",
  crm:         "CRM-RJ 52.131150-6",
  clinic:      "JB Clínica Estética Avançada",
  tagline:     "Sua melhor versão, com naturalidade",
  address:     "Rua Ismael Augusto Rocha, 121 · Centro · Tanguá / RJ",

  // WhatsApp da clínica (só dígitos: 55 + DDD + número)
  supportWhatsapp: "5521999242988",

  // Link da política de privacidade (LGPD). Deixe "" se não houver.
  privacyUrl: ""
};
