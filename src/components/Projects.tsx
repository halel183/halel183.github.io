import { PageLayout, Text} from "@primer/react";
import Footer from "./Footer";
import NavBar from "./NavBar";
import { Card, Stack, Heading} from '@primer/react-brand'
import './Projects.css';

function Projects() {
  document.title = 'projects';
  return (
    <PageLayout>
      <PageLayout.Header>
        {NavBar()}
        <Heading as="h1" aria-label="Title" className="title">
          projects
        </Heading>
      </PageLayout.Header>
      <PageLayout.Content>
        <Stack direction="horizontal">
            <Card className="project-card" href="https://colab.research.google.com/drive/101U_q7ewOawi7SiBD5TbvUjDCfiJVNc1?usp=sharing" variant="minimal" ctaVariant="none">
              <Card.Heading>bias in boston traffic stops, 2022</Card.Heading>
              <Card.Description>
                <Text size="medium">Analyzing racial bias within Boston Police Department traffic stops.</Text><br/>
                <i><Text size="small">Python, Pandas, SkLearn RandomForestClassifier, Matplotlib, Seaborn, Plotly.</Text></i>
              </Card.Description>
            </Card>
            <Card className="project-card" href="https://www.mesi-catering.com" variant="minimal" ctaVariant="none">
              <Card.Heading>mesi catering website, 2026</Card.Heading>
              <Card.Description>
                <Text size="medium">Designed website for my aunt's catering business.</Text><br/><br/>
                <i><Text size="small">Cloudflare Security/Host, Vite Build, React, Typescript.</Text></i>
              </Card.Description>
            </Card>
          </Stack>
      </PageLayout.Content>
      {Footer()}
    </PageLayout>

  );
}
export default Projects;