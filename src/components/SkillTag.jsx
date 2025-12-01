import React from 'react';
import {
  ReactIcon,
  AngularIcon,
  NodeIcon,
  PythonIcon,
  JavaScriptIcon,
  JavaIcon,
  ExpressIcon,
  DjangoIcon,
  SpringBootIcon,
  LaravelIcon,
  KotlinIcon,
  RubyIcon,
  PostgreSQLIcon,
  MySQLIcon,
  MongoDBIcon,
  Neo4jIcon,
} from './TechnologyIcons';

const iconMap = {
  React: <ReactIcon />,
  Angular: <AngularIcon />,
  'Node.js': <NodeIcon />,
  Express: <ExpressIcon />,
  Django: <DjangoIcon />,
  'Spring Boot': <SpringBootIcon />,
  Laravel: <LaravelIcon />,
  JavaScript: <JavaScriptIcon />,
  Python: <PythonIcon />,
  Java: <JavaIcon />,
  Kotlin: <KotlinIcon />,
  Ruby: <RubyIcon />,
  PostgreSQL: <PostgreSQLIcon />,
  MySQL: <MySQLIcon />,
  MongoDB: <MongoDBIcon />,
  Neo4j: <Neo4jIcon />,
};

const SkillTag = ({ name }) => (
  <div className="skill-tag" title={name}>
    <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      {iconMap[name] || null}
      <span>{name}</span>
    </span>
  </div>
);

export default SkillTag;
