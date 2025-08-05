import 'swagger-ui-react/swagger-ui.css';
import { swaggerSpec } from './swagger';
import SwaggerUI from 'swagger-ui-react';

export default function SwaggerPage() {
  return <SwaggerUI spec={swaggerSpec} />;
}
