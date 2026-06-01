import { Link } from 'react-router-dom';
import { Layout, Typography, Card, Row, Col } from 'antd';
import { domains } from '@/config/domains';

const { Header, Content, Footer } = Layout;
const { Title, Paragraph } = Typography;

export default function LandingPage() {
  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center', background: '#fff' }}>
        <Title level={4} style={{ margin: 0 }}>
          Multi-Agent Platform
        </Title>
      </Header>
      <Content style={{ padding: '48px 24px', maxWidth: 960, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <Title>Multi-Agent Engineer</Title>
          <Paragraph style={{ fontSize: 18 }}>
            基于 LangGraph 的企业级多智能体平台
          </Paragraph>
        </div>
        <Row gutter={[24, 24]}>
          {domains
            .filter((d) => d.enabled)
            .map((domain) => (
              <Col xs={24} sm={12} key={domain.id}>
                <Link to={`/${domain.id}`}>
                  <Card hoverable>
                    <Card.Meta
                      title={`${domain.icon} ${domain.name}`}
                      description={domain.description}
                    />
                  </Card>
                </Link>
              </Col>
            ))}
        </Row>
      </Content>
      <Footer style={{ textAlign: 'center' }}>
        Multi-Agent Platform ©{new Date().getFullYear()}
      </Footer>
    </Layout>
  );
}
