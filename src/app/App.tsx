/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import { useState } from 'react';
import {
  Button,
  Input,
  TextArea,
  Select,
  DatePicker,
  Checkbox,
  Card,
  Badge,
  Text,
  Tabs,
  Table,
  FormSection,
  ChartCard,
  spacing,
  colors,
} from './components/library';
import { 
  Plus, 
  Edit, 
  Trash2, 
  TrendingUp, 
  Users, 
  DollarSign,
  ShoppingCart,
  AlertCircle,
  CheckCircle,
  Activity
} from 'lucide-react';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    category: '',
    date: '',
    terms: false,
  });

  const containerStyle = css`
    max-width: 1400px;
    margin: 0 auto;
    padding: ${spacing['2xl']};
    background-color: ${colors.neutral[50]};
    min-height: 100vh;
  `;

  const headerStyle = css`
    margin-bottom: ${spacing['2xl']};
  `;

  const sectionStyle = css`
    margin-bottom: ${spacing['3xl']};
  `;

  const gridStyle = css`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: ${spacing.lg};
    margin-bottom: ${spacing.lg};
  `;

  const twoColumnGridStyle = css`
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: ${spacing.lg};
    margin-bottom: ${spacing.lg};

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }
  `;

  // Dados para a tabela
  const tableData = [
    { id: 1, name: 'João Silva', email: 'joao@email.com', status: 'Ativo', role: 'Admin' },
    { id: 2, name: 'Maria Santos', email: 'maria@email.com', status: 'Ativo', role: 'Editor' },
    { id: 3, name: 'Pedro Costa', email: 'pedro@email.com', status: 'Inativo', role: 'Viewer' },
  ];

  // Dados para os gráficos
  const doughnutData = {
    labels: ['Vendas', 'Marketing', 'Suporte', 'Desenvolvimento'],
    datasets: [
      {
        label: 'Distribuição de Equipes',
        data: [30, 20, 15, 35],
        backgroundColor: [
          colors.blue[400],
          colors.green[400],
          colors.yellow[400],
          colors.red[400],
        ],
      },
    ],
  };

  const lineData = {
    labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
    datasets: [
      {
        label: 'Vendas 2024',
        data: [12, 19, 15, 25, 22, 30],
        borderColor: colors.blue[500],
        backgroundColor: colors.blue[100],
      },
    ],
  };

  const barData = {
    labels: ['Q1', 'Q2', 'Q3', 'Q4'],
    datasets: [
      {
        label: 'Receita',
        data: [65, 75, 80, 90],
        backgroundColor: colors.green[400],
      },
    ],
  };

  // Dados adicionais para demonstrar todas as variantes
  const redLineData = {
    labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
    datasets: [
      {
        label: 'Alertas',
        data: [5, 8, 6, 12, 9, 7],
        borderColor: colors.red[500],
        backgroundColor: colors.red[100],
      },
    ],
  };

  const yellowBarData = {
    labels: ['Q1', 'Q2', 'Q3', 'Q4'],
    datasets: [
      {
        label: 'Pendências',
        data: [45, 38, 52, 41],
        backgroundColor: colors.yellow[400],
      },
    ],
  };

  const neutralDoughnutData = {
    labels: ['Categoria A', 'Categoria B', 'Categoria C'],
    datasets: [
      {
        label: 'Distribuição',
        data: [40, 35, 25],
        backgroundColor: [
          colors.neutral[400],
          colors.neutral[500],
          colors.neutral[600],
        ],
      },
    ],
  };

  return (
    <div css={containerStyle}>
      {/* Header */}
      <div css={headerStyle}>
        <Text variant="title" as="h1">
          Biblioteca de Componentes
        </Text>
        <Text variant="subtitle">
          Demonstração completa de todos os componentes disponíveis
        </Text>
      </div>

      {/* Cards - Todas as Variantes */}
      <section css={sectionStyle}>
        <Text variant="subtitle" as="h2" style={{ marginBottom: spacing.lg }}>
          Cards com Todas as Variantes de Cores
        </Text>
        <div css={gridStyle}>
          <Card
            title="Card Neutro"
            primaryContent="1.234"
            secondaryContent="Variante padrão neutra"
            icon={Activity}
            variant="neutral"
          />
          <Card
            title="Total de Vendas"
            primaryContent="R$ 45.231"
            secondaryContent="+20.1% em relação ao mês anterior"
            icon={DollarSign}
            variant="green"
          />
          <Card
            title="Novos Usuários"
            primaryContent="1.234"
            secondaryContent="+12% esta semana"
            icon={Users}
            variant="blue"
          />
          <Card
            title="Pedidos Pendentes"
            primaryContent="89"
            secondaryContent="Requer atenção"
            icon={ShoppingCart}
            variant="yellow"
          />
          <Card
            title="Alertas Críticos"
            primaryContent="12"
            secondaryContent="Verificar imediatamente"
            icon={AlertCircle}
            variant="red"
          />
        </div>
      </section>

      {/* Gráficos - Todas as Variantes */}
      <section css={sectionStyle}>
        <Text variant="subtitle" as="h2" style={{ marginBottom: spacing.lg }}>
          Cards de Gráficos - Todas as Variantes de Cores
        </Text>
        
        <div css={gridStyle}>
          <ChartCard
            title="Distribuição Geral"
            subtitle="Variante neutra"
            chartType="doughnut"
            chartData={neutralDoughnutData}
            variant="neutral"
          />
          <ChartCard
            title="Distribuição de Equipes"
            subtitle="Por departamento"
            chartType="doughnut"
            chartData={doughnutData}
            variant="blue"
          />
          <ChartCard
            title="Vendas Mensais"
            subtitle="Primeiro semestre de 2024"
            chartType="line"
            chartData={lineData}
            variant="green"
          />
        </div>

        <div css={gridStyle}>
          <ChartCard
            title="Pendências Trimestrais"
            subtitle="Itens aguardando resolução"
            chartType="bar"
            chartData={yellowBarData}
            variant="yellow"
          />
          <ChartCard
            title="Alertas do Sistema"
            subtitle="Evolução mensal"
            chartType="line"
            chartData={redLineData}
            variant="red"
          />
          <ChartCard
            title="Receita Trimestral"
            subtitle="Em milhares de reais"
            chartType="bar"
            chartData={barData}
            variant="green"
          />
        </div>
      </section>

      {/* Tabela */}
      <section css={sectionStyle}>
        <Table
          title="Usuários do Sistema"
          columns={[
            { key: 'id', header: 'ID' },
            { key: 'name', header: 'Nome' },
            { key: 'email', header: 'E-mail' },
            {
              key: 'status',
              header: 'Status',
              isBadge: true,
              badgeVariant: 'green',
            },
            {
              key: 'role',
              header: 'Função',
              isBadge: true,
              badgeVariant: 'blue',
            },
          ]}
          data={tableData}
          actions={[
            {
              icon: Edit,
              label: 'Editar',
              onClick: (row) => alert(`Editar ${row.name}`),
              variant: 'blue',
            },
            {
              icon: Trash2,
              label: 'Excluir',
              onClick: (row) => alert(`Excluir ${row.name}`),
              variant: 'red',
            },
          ]}
        />
      </section>

      {/* Formulário */}
      <section css={sectionStyle}>
        <Text variant="subtitle" as="h2" style={{ marginBottom: spacing.lg }}>
          Formulário de Exemplo
        </Text>
        <div css={twoColumnGridStyle}>
          <FormSection title="Informações Pessoais">
            <Input
              label="Nome completo"
              placeholder="Digite seu nome"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            <Input
              label="E-mail"
              type="email"
              placeholder="seu@email.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
            <DatePicker
              label="Data de nascimento"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            />
          </FormSection>

          <FormSection title="Mensagem">
            <Select
              label="Categoria"
              options={[
                { value: 'suporte', label: 'Suporte' },
                { value: 'vendas', label: 'Vendas' },
                { value: 'feedback', label: 'Feedback' },
              ]}
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            />
            <TextArea
              label="Mensagem"
              placeholder="Digite sua mensagem..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            />
            <Checkbox
              label="Aceito os termos e condições"
              helperText="Você deve aceitar os termos para continuar"
              checked={formData.terms}
              onChange={(e) => setFormData({ ...formData, terms: e.target.checked })}
            />
          </FormSection>
        </div>
      </section>

      {/* Botões */}
      <section css={sectionStyle}>
        <Text variant="subtitle" as="h2" style={{ marginBottom: spacing.lg }}>
          Botões
        </Text>
        <div css={gridStyle}>
          <div>
            <Text variant="body" style={{ marginBottom: spacing.sm }}>
              Botões Solid
            </Text>
            <div style={{ display: 'flex', gap: spacing.sm, flexWrap: 'wrap' }}>
              <Button variant="blue">Azul</Button>
              <Button variant="green">Verde</Button>
              <Button variant="yellow">Amarelo</Button>
              <Button variant="red">Vermelho</Button>
              <Button variant="neutral">Neutro</Button>
            </div>
          </div>
          <div>
            <Text variant="body" style={{ marginBottom: spacing.sm }}>
              Botões Outline
            </Text>
            <div style={{ display: 'flex', gap: spacing.sm, flexWrap: 'wrap' }}>
              <Button variant="blue" styleVariant="outline">
                Azul
              </Button>
              <Button variant="green" styleVariant="outline">
                Verde
              </Button>
              <Button variant="yellow" styleVariant="outline">
                Amarelo
              </Button>
              <Button variant="red" styleVariant="outline">
                Vermelho
              </Button>
            </div>
          </div>
          <div>
            <Text variant="body" style={{ marginBottom: spacing.sm }}>
              Botões com Ícones
            </Text>
            <div style={{ display: 'flex', gap: spacing.sm, flexWrap: 'wrap' }}>
              <Button variant="blue" leftIcon={Plus}>
                Adicionar
              </Button>
              <Button variant="green" rightIcon={Edit}>
                Editar
              </Button>
              <Button variant="red" leftIcon={Trash2} styleVariant="outline">
                Excluir
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section css={sectionStyle}>
        <Text variant="subtitle" as="h2" style={{ marginBottom: spacing.lg }}>
          Abas (Tabs)
        </Text>
        <Tabs
          tabs={[
            {
              id: 'overview',
              label: 'Visão Geral',
              content: (
                <div>
                  <Text variant="body">
                    Esta é a aba de visão geral. Aqui você pode exibir informações gerais sobre o
                    conteúdo.
                  </Text>
                </div>
              ),
            },
            {
              id: 'details',
              label: 'Detalhes',
              content: (
                <div>
                  <Text variant="body">
                    Conteúdo detalhado com informações mais específicas sobre o tema.
                  </Text>
                </div>
              ),
            },
            {
              id: 'settings',
              label: 'Configurações',
              content: (
                <div>
                  <Text variant="body">
                    Área de configurações onde o usuário pode ajustar preferências.
                  </Text>
                </div>
              ),
            },
          ]}
        />
      </section>

      {/* Badges */}
      <section css={sectionStyle}>
        <Text variant="subtitle" as="h2" style={{ marginBottom: spacing.lg }}>
          Badges
        </Text>
        <div style={{ display: 'flex', gap: spacing.sm, flexWrap: 'wrap' }}>
          <Badge variant="blue">Azul</Badge>
          <Badge variant="green">Verde</Badge>
          <Badge variant="yellow">Amarelo</Badge>
          <Badge variant="red">Vermelho</Badge>
          <Badge variant="neutral">Neutro</Badge>
        </div>
      </section>

      {/* Tipografia */}
      <section css={sectionStyle}>
        <Text variant="subtitle" as="h2" style={{ marginBottom: spacing.lg }}>
          Tipografia
        </Text>
        <div style={{ display: 'flex', flexDirection: 'column', gap: spacing.md }}>
          <Text variant="title" as="h1">
            Título Principal (H1)
          </Text>
          <Text variant="subtitle" as="h2">
            Subtítulo (H2)
          </Text>
          <Text variant="body">
            Texto de corpo regular. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </Text>
          <Text variant="body" as="a" href="#" style={{ width: 'fit-content' }}>
            Link de exemplo
          </Text>
        </div>
      </section>
    </div>
  );
}

export default App;