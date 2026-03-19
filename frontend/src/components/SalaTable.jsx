import {
  Table, TableHead, TableRow, TableCell, TableBody
} from "@mui/material";

export default function SalaTable({ salas }) {
  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>Nome</TableCell>
          <TableCell>Edifício</TableCell>
          <TableCell>Projetor</TableCell>
          <TableCell>Internet</TableCell>
          <TableCell>Som</TableCell>
        </TableRow>
      </TableHead>

      <TableBody>
        {salas.map(s => (
          <TableRow key={s.id}>
            <TableCell>{s.nome}</TableCell>
            <TableCell>{s.edificio}</TableCell>
            <TableCell>{s.projetor_funciona ? "OK" : "Falha"}</TableCell>
            <TableCell>{s.internet_funciona ? "OK" : "Falha"}</TableCell>
            <TableCell>{s.som_funciona ? "OK" : "Falha"}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}