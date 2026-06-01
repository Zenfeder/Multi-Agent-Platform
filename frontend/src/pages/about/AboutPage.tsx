import { Layout, Typography } from 'antd';

const { Content } = Layout;

export default function AboutPage() {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Content style={{ padding: '48px 24px', maxWidth: 800, margin: '0 auto' }}>
        <Typography>
          <Typography.Title>About</Typography.Title>
          <Typography.Paragraph>
            基于 LangGraph 的企业级多智能体平台 —— 个人能力展示基座。
          </Typography.Paragraph>
        </Typography>
      </Content>
    </Layout>
  );
}
