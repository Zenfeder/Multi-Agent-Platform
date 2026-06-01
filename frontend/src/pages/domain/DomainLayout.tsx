import { Outlet, useParams, Navigate } from 'react-router-dom';
import { Layout, Menu } from 'antd';
import { domains } from '@/config/domains';

const { Header, Sider, Content } = Layout;

export default function DomainLayout() {
  const { domainId, capabilityId } = useParams();
  const domain = domains.find((d) => d.id === domainId);

  if (!domain || !domain.enabled) {
    return <Navigate to="/" replace />;
  }

  const menuItems = domain.capabilities.map((cap) => ({
    key: `/${domain.id}/${cap.id}`,
    icon: <span>{cap.icon}</span>,
    label: cap.name,
  }));

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center', background: '#fff', borderBottom: '1px solid #f0f0f0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {domains
            .filter((d) => d.enabled)
            .map((d) => (
              <a
                key={d.id}
                href={`/${d.id}`}
                style={{
                  padding: '8px 16px',
                  fontWeight: d.id === domainId ? 600 : 400,
                  color: d.id === domainId ? '#1677ff' : undefined,
                  borderBottom: d.id === domainId ? '2px solid #1677ff' : '2px solid transparent',
                  textDecoration: 'none',
                }}
              >
                {d.icon} {d.name}
              </a>
            ))}
          <a href="/about" style={{ padding: '8px 16px', textDecoration: 'none', color: undefined }}>
            关于我
          </a>
        </div>
      </Header>
      <Layout>
        <Sider width={200} theme="light" style={{ borderRight: '1px solid #f0f0f0' }}>
          <Menu
            mode="inline"
            selectedKeys={[`/${domainId}/${capabilityId}`]}
            items={menuItems}
            style={{ height: '100%', borderRight: 0 }}
            onClick={({ key }) => {
              window.location.href = key;
            }}
          />
        </Sider>
        <Content style={{ padding: 24, background: '#fff' }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
