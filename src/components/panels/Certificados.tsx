import { certificados } from "@/content/certificados";
import s from "./Certificados.module.css";

/* Certificados: seção do fichário, em papel de diploma (moldura dupla e selo). */
export function CertificadosSecao() {
  return (
    <section className={s.secao} aria-labelledby="certificados-titulo">
      <h3 id="certificados-titulo" className={s.title}>
        certificados
      </h3>
      <p className={s.sub}>os que eu mais quis destacar</p>
      <ul className={s.lista}>
        {certificados.map((c) => (
          <li key={c.titulo} className={s.diploma}>
            <p className={s.emissor}>{c.emissor}</p>
            <h4 className={s.nome}>{c.titulo}</h4>
            <p className={s.meta}>emitido em {c.emitido}</p>
            {c.competencias.length > 0 && (
              <p className={s.competencias}>
                {c.competencias.map((k, i) => (
                  <span key={k}>
                    {i > 0 && " · "}
                    <span className={s.competencia}>{k}</span>
                  </span>
                ))}
              </p>
            )}
            {(c.url || c.credencial) && (
              <p className={s.credencial}>
                {c.url ? (
                  <a href={c.url} target="_blank" rel="noopener noreferrer">
                    ver credencial <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <>
                    credencial <code>{c.credencial}</code>
                  </>
                )}
              </p>
            )}
            <span className={s.selo} aria-hidden="true" />
          </li>
        ))}
      </ul>
    </section>
  );
}
