# Configuração de e-mail da área do cliente

1. Configurar SMTP próprio no Supabase (Auth > SMTP), com domínio remetente validado.
2. Garantir confirmação de e-mail habilitada e cadastro público habilitado.
3. Copiar templates/confirmation.html para o template Confirm signup, assunto: Código de confirmação | Alemão Pneus.
4. Configurar Site URL https://www.alemaopneusbotucatu.com.br e testar código em e-mail externo autorizado.
5. Após teste de entrega e confirmação, alterar PUBLIC_SIGNUP para true em cliente/index.html e publicar. Não desabilitar confirmação de e-mail.
