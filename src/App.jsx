import { Container } from "./components/Container";
import { Aside } from "./components/Aside";
import { SearchInput } from "./components/SearchInput";
import { Main } from "./components/Main.jsx";
import { Typography } from "./components/Typography";
import { DailyBudget } from "./components/DailyBudget";
import Card, { CardBody } from "./components/Card";
import { SavingsStatus } from "./components/SavingsStatus";
import { Transactions } from "./components/Transactions";
import { Accounts } from "./components/Accounts";
import styles from "./app.module.css";
function App() {
  return (
    <Container>
      <Aside />
      <Main>
        <div className={styles.container}>
          <SearchInput />

          <div>
            <Typography variant="h1">Olá, Angela!</Typography>

            <Typography variant="body">
              Veja como estão suas finanças hoje.
            </Typography>
          </div>

          <section className={styles.grid}>
            <Card>
              <Card.Header>Orçamento diário disponível</Card.Header>
              <CardBody>
                <DailyBudget value={200} />
              </CardBody>
            </Card>

            <Card>
              <Card.Header>Progresso da meta financeira</Card.Header>
              <Card.Body>
                <SavingsStatus percent={40} />
              </Card.Body>
            </Card>

            <Card>
              <Card.Header>Movimentação financeira</Card.Header>
              <Card.Body>
                <Transactions />
              </Card.Body>
            </Card>

            <Card>
              <Card.Header>Minhas contas</Card.Header>
              <Card.Body>
                <Accounts />
              </Card.Body>
            </Card>
          </section>
        </div>
      </Main>
    </Container>
  );
}

export default App;
