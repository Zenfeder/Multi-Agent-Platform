import { useParams } from 'react-router-dom';
import { Typography } from 'antd';
import { domains } from '@/config/domains';

const { Title, Paragraph } = Typography;

export default function CapabilityPage() {
  const { domainId, capabilityId } = useParams();
  const domain = domains.find((d) => d.id === domainId);
  const capability = domain?.capabilities.find((c) => c.id === capabilityId);

  if (!domain || !capability) {
    return <Paragraph>页面不存在</Paragraph>;
  }

  return (
    <div>
      <Title level={3}>
        {capability.icon} {capability.name}
      </Title>
      <Paragraph>
        {domain.name} - {capability.name}（开发中）
      </Paragraph>
    </div>
  );
}
