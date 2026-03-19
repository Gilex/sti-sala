export default function SalaList() {
  const [salas, setSalas] = useState([]);

  useEffect(() => {
    api.get("/salas/")
      .then(res => {
        console.log(res.data);
        setSalas(res.data || []);
      })
      .catch(err => console.error("Erro:", err));
  }, []);

  if (!salas.length) return <p>Sem dados...</p>;

  return (
    <div>
      <h2>Lista de Salas</h2>

      {salas.map((sala) => (
        <div key={sala.id} style={{border: "1px solid #ccc", margin: 10, padding: 10}}>
          <h4>{sala.nome || sala.sala} ({sala.numero})</h4>

          <p>Edifício: {sala.edificio}</p>
          <p>Piso: {sala.piso}</p>

          <p>Projetor: {sala.projetor_funciona ? "OK" : "Falha"}</p>
          <p>Internet: {sala.internet_funciona ? "OK" : "Falha"}</p>
          <p>Som: {sala.som_funciona ? "OK" : "Falha"}</p>

          {sala.condicoes && <p><b>Obs:</b> {sala.condicoes}</p>}
        </div>
      ))}
    </div>
  );
}