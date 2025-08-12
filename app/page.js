import React from 'react';
import { Button, Space, Typography, Card } from 'antd';

const { Title } = Typography;

function Home() {
  return (
    <Card
      style={{
        maxWidth: 400,
        margin: '40px auto',
        padding: '20px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        borderRadius: '12px',
        background: 'linear-gradient(to right, #f0f2f5, #e6f7ff)',
      }}
    >
      <Title level={4} style={{ textAlign: 'center', marginBottom: 20 }}>
        Button Variants
      </Title>

      <Space direction="vertical" style={{ width: '100%' }}>
        <Button type="primary">Primary</Button>
        <Button type="default" danger> Default Danger</Button>
        <Button type="dashed" ghost>Dashed Ghost</Button>
        <Button type="text" disabled>Text Disabled</Button>
        <Button type="link" danger>
          Link Danger
        </Button>
        <Button type="primary" ghost danger>
          Ghost Danger
        </Button>
      </Space>
    </Card>
  );
};

export default Home;
