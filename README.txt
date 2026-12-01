ELO — ficheiros de apoio para Expo Snack
========================================

Este ZIP NÃO inclui App.js, conforme solicitado.
Cola manualmente o teu App.js na raiz do projecto Snack.

Estrutura:
- supabase.js
- styles/theme.js
- components/Avatar.js
- components/Header.js
- components/BottomBar.js
- components/PostCard.js
- components/InputField.js
- screens/LoginScreen.js
- screens/HomeScreen.js
- screens/ExploreScreen.js
- screens/CreateScreen.js
- screens/ReelsScreen.js
- screens/ChatScreen.js
- screens/ProfileScreen.js
- screens/NotificationsScreen.js

No Snack, cria as pastas e coloca cada ficheiro no caminho indicado.
Confirma que as dependências compatíveis com o SDK do teu Snack estão instaladas:
@supabase/supabase-js
@react-native-async-storage/async-storage
@expo/vector-icons
expo-image-picker

NOTAS IMPORTANTES:
1. O projecto usa o URL e a chave publishable do Supabase ELO indicados na configuração.
2. A chave publishable pode estar no cliente; nunca coloques service_role no App.
3. O bucket elo-media e as tabelas/políticas Supabase têm de existir para as funções correspondentes.
4. O ChatScreen incluído é apenas uma base de mensagens gerais; não é chat privado entre duas pessoas.
5. ReelsScreen é uma tela inicial/placeholder, ainda não implementa reprodução de vídeos.
6. Alguns botões (comentários, edição de perfil e pesquisa) ainda precisam de implementação.
7. Não há dados fictícios: as listas tentam carregar dados reais do Supabase.


As informações de ligação do Supabase estão também no ficheiro SUPABASE_CONFIG.txt.
O supabase.js já está preenchido com o URL e a chave publicável do projecto ELO.
