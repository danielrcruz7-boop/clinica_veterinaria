import { useState, type FormEvent } from "react";
import "./App.css";

type Tutor = {
  id: number;
  nome: string;
  cpf: string;
  telefone: string;
};

type Pet = {
  id: number;
  nome: string;
  especie: string;
  tutorId: number;
};

type Agendamento = {
  id: number;
  data: string;
  hora: string;
  tutorId: number;
  petId: number;
};

function App() {
  const [usuarios, setUsuarios] = useState([
    { nome: "Administrador", email: "admin@clinica.com", senha: "123456" }
  ]);

  const [logado, setLogado] = useState(false);
  const [cadastro, setCadastro] = useState(false);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [usuario, setUsuario] = useState("");

  const [pagina, setPagina] = useState("Início");

  const [tutores, setTutores] = useState<Tutor[]>([]);
  const [pets, setPets] = useState<Pet[]>([]);
  const [agendamentos, setAgendamentos] = useState<Agendamento[]>([]);

  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [telefone, setTelefone] = useState("");
  const [especie, setEspecie] = useState("");
  const [tutorId, setTutorId] = useState("");
  const [petId, setPetId] = useState("");
  const [data, setData] = useState("");
  const [hora, setHora] = useState("");

  const [busca, setBusca] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [editando, setEditando] = useState<number | null>(null);

  function entrar(e: FormEvent) {
    e.preventDefault();

    const encontrado = usuarios.find(
      u => u.email === email && u.senha === senha
    );

    if (encontrado) {
      setUsuario(encontrado.nome);
      setLogado(true);
      setMensagem("");
    } else {
      setMensagem("E-mail ou senha incorretos.");
    }
  }

  function cadastrarUsuario(e: FormEvent) {
    e.preventDefault();

    if (usuarios.some(u => u.email === email)) {
      setMensagem("Este e-mail já está cadastrado.");
      return;
    }

    setUsuarios([...usuarios, { nome, email, senha }]);
    setMensagem("Cadastro realizado! Faça seu login.");

    setCadastro(false);
    setNome("");
    setEmail("");
    setSenha("");
  }

  function sair() {
    setLogado(false);
    setEmail("");
    setSenha("");
    setUsuario("");
    setPagina("Início");
  }

  function cadastrarTutor(e: FormEvent) {
    e.preventDefault();

    if (editando !== null) {
      setTutores(tutores.map(t =>
        t.id === editando ? { ...t, nome, cpf, telefone } : t
      ));
      setMensagem("Tutor atualizado!");
      setEditando(null);
    } else {
      setTutores([...tutores, {
        id: Date.now(), nome, cpf, telefone
      }]);
      setMensagem("Tutor cadastrado!");
    }

    setNome("");
    setCpf("");
    setTelefone("");
  }

  function editarTutor(t: Tutor) {
    setEditando(t.id);
    setNome(t.nome);
    setCpf(t.cpf);
    setTelefone(t.telefone);
  }

  function cadastrarPet(e: FormEvent) {
    e.preventDefault();

    setPets([...pets, {
      id: Date.now(),
      nome,
      especie,
      tutorId: Number(tutorId)
    }]);

    setNome("");
    setEspecie("");
    setTutorId("");
    setMensagem("Pet cadastrado!");
  }

  function cadastrarAgendamento(e: FormEvent) {
    e.preventDefault();

    setAgendamentos([...agendamentos, {
      id: Date.now(),
      data,
      hora,
      tutorId: Number(tutorId),
      petId: Number(petId)
    }]);

    setData("");
    setHora("");
    setTutorId("");
    setPetId("");
    setMensagem("Agendamento realizado!");
  }

  function renderizarPagina() {
    switch (pagina) {
      case "Tutores":
        return (
          <>
            <h2>Tutores</h2>

            <form onSubmit={cadastrarTutor}>
              <input placeholder="Nome" value={nome}
                onChange={e => setNome(e.target.value)} required />

              <input placeholder="CPF" value={cpf}
                onChange={e => setCpf(e.target.value)} required />

              <input placeholder="Telefone" value={telefone}
                onChange={e => setTelefone(e.target.value)} required />

              <button>{editando ? "Atualizar" : "Cadastrar"}</button>
            </form>

            <input placeholder="Pesquisar tutor..."
              value={busca}
              onChange={e => setBusca(e.target.value)} />

            {tutores.filter(t =>
              t.nome.toLowerCase().includes(busca.toLowerCase())
            ).map(t => (
              <p key={t.id}>
                {t.nome} - {t.cpf} - {t.telefone}
                <button onClick={() => editarTutor(t)}>Editar</button>
              </p>
            ))}
          </>
        );

      case "Pets":
        return (
          <>
            <h2>Pets</h2>

            <form onSubmit={cadastrarPet}>
              <input placeholder="Nome do pet" value={nome}
                onChange={e => setNome(e.target.value)} required />

              <input placeholder="Espécie" value={especie}
                onChange={e => setEspecie(e.target.value)} required />

              <select value={tutorId}
                onChange={e => setTutorId(e.target.value)} required>
                <option value="">Selecione o tutor</option>
                {tutores.map(t => (
                  <option key={t.id} value={t.id}>{t.nome}</option>
                ))}
              </select>

              <button>Cadastrar pet</button>
            </form>

            {pets.map(p => (
              <p key={p.id}>
                {p.nome} - {p.especie} - {
                  tutores.find(t => t.id === p.tutorId)?.nome
                }
              </p>
            ))}
          </>
        );

      case "Agendamentos":
        return (
          <>
            <h2>Agendamentos</h2>

            <form onSubmit={cadastrarAgendamento}>
              <select value={tutorId}
                onChange={e => {
                  setTutorId(e.target.value);
                  setPetId("");
                }} required>
                <option value="">Selecione o tutor</option>
                {tutores.map(t => (
                  <option key={t.id} value={t.id}>{t.nome}</option>
                ))}
              </select>

              <select value={petId}
                onChange={e => setPetId(e.target.value)} required>
                <option value="">Selecione o pet</option>
                {pets.filter(p => p.tutorId === Number(tutorId)).map(p => (
                  <option key={p.id} value={p.id}>{p.nome}</option>
                ))}
              </select>

              <label>Data:</label>
              <input type="date" value={data}
                onChange={e => setData(e.target.value)} required />

              <label>Horário:</label>
              <select value={hora}
                onChange={e => setHora(e.target.value)} required>
                <option value="">Selecione o horário</option>
                {Array.from({ length: 10 }, (_, i) => i + 8).map(h => (
                  <option key={h} value={`${String(h).padStart(2, "0")}:00`}>
                    {String(h).padStart(2, "0")}:00
                  </option>
                ))}
              </select>

              <button>Agendar</button>
            </form>

            <h3>Consultas cadastradas</h3>

            {agendamentos
              .slice()
              .sort((a, b) =>
                `${a.data} ${a.hora}`.localeCompare(`${b.data} ${b.hora}`)
              )
              .map(a => (
                <p key={a.id}>
                  {a.data} às {a.hora} -
                  {" "}{tutores.find(t => t.id === a.tutorId)?.nome} -
                  {" "}{pets.find(p => p.id === a.petId)?.nome}
                </p>
              ))}
          </>
        );

      default:
        return (
          <>
            <h2>Bem-vindo, {usuario}!</h2>
            <p>Sistema de gerenciamento da Clínica Veterinária.</p>
          </>
        );
    }
  }

  if (!logado) {
    return (
      <div className="login">
        <form onSubmit={cadastro ? cadastrarUsuario : entrar}>
          <h2>Clínica Veterinária</h2>

          {cadastro && (
            <input placeholder="Nome completo" value={nome}
              onChange={e => setNome(e.target.value)} required />
          )}

          <input type="email" placeholder="E-mail"
            value={email}
            onChange={e => setEmail(e.target.value)} required />

          <input type="password" placeholder="Senha"
            value={senha}
            onChange={e => setSenha(e.target.value)} required />

          <button>{cadastro ? "Cadastrar" : "Entrar"}</button>

          <p>{mensagem}</p>

          <button type="button" onClick={() => {
            setCadastro(!cadastro);
            setMensagem("");
          }}>
            {cadastro ? "Voltar ao login" : "Criar conta"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <>
      <header>
        <h2>Clínica Veterinária</h2>
        <span>{usuario}</span>
      </header>

      <nav>
        {["Início", "Tutores", "Pets", "Agendamentos"].map(item => (
          <button key={item} onClick={() => {
            setPagina(item);
            setMensagem("");
          }}>
            {item}
          </button>
        ))}

        <button onClick={sair}>Sair</button>
      </nav>

      <main>
        {mensagem && <p>{mensagem}</p>}
        {renderizarPagina()}
      </main>
    </>
  );
}

export default App;