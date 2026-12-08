import { CLIENTES } from "./content";

/** Faixa deslizante com os logos dos clientes, todos na mesma cor (branco sobre azul-petróleo). */
export function Marquee() {
  const group = (hidden: boolean) => (
    <div className="mqg" aria-hidden={hidden || undefined}>
      {CLIENTES.map((c) => (
        <img key={c.nome} src={c.mono} alt={hidden ? "" : c.nome} loading="lazy" />
      ))}
    </div>
  );
  return (
    <div className="mq">
      <div className="mqt">
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}
