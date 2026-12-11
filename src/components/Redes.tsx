import { DESTINO_PEDIDOS } from "@/lib/pedidos";

const redes = [
  { nome: "Instagram", url: "https://www.instagram.com/vaoestudio/", desenho: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.8" r="1" fill="currentColor" stroke="none"/></> },
  { nome: "Pinterest", url: "https://www.pinterest.com/vaoestudio/", desenho: <path fill="currentColor" stroke="none" d="M12.2 2a9.9 9.9 0 0 0-3.6 19.1c-.1-.8 0-1.8.2-2.7l1.4-5.8s-.4-.8-.4-1.9c0-1.8 1-3.1 2.3-3.1 1.1 0 1.6.8 1.6 1.8 0 1.1-.7 2.8-1.1 4.3-.3 1.3.7 2.3 2 2.3 2.4 0 4-3 4-6.4 0-2.6-1.7-4.5-4.9-4.5-3.6 0-5.9 2.7-5.9 5.7 0 1 .3 1.8.8 2.4.2.3.2.4.1.7l-.3 1c0 .4-.3.5-.6.4-1.7-.7-2.5-2.5-2.5-4.6 0-3.5 2.9-7.7 8.6-7.7 4.6 0 7.6 3.3 7.6 6.9 0 4.7-2.6 8.3-6.5 8.3-1.3 0-2.5-.7-2.9-1.5l-.8 3c-.3.9-.8 1.9-1.2 2.5A10 10 0 1 0 12.2 2Z"/> },
  ...(DESTINO_PEDIDOS.modo === "whatsapp" ? [{ nome:"WhatsApp", url:"https://wa.me/"+DESTINO_PEDIDOS.numero, desenho:<><path d="M20.7 11.5a8.7 8.7 0 0 1-12.9 7.7L3 20.5l1.3-4.7a8.7 8.7 0 1 1 16.4-4.3Z"/><path d="M8.1 7.1c-.8.4-.7 2-.2 3.1 1.1 2.5 3.3 4.5 5.9 5.1 1.2.3 2.2-.3 2.4-1.4l-2.2-1.3-.9 1c-1.5-.6-2.6-1.6-3.4-3l.8-1.1-1.1-2.5Z" fill="currentColor" stroke="none"/></>}]:[])
];

export function Redes() {
  return <nav aria-label="Redes e contato" className="redes">{redes.map(rede=>
    <a key={rede.nome} href={rede.url} target="_blank" rel="noopener noreferrer" aria-label={rede.nome} title={rede.nome}><svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" strokeWidth="1.6">{rede.desenho}</svg></a>
  )}</nav>;
}
