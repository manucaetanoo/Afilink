import Image from "next/image";
import Link from "next/link";
import { unstable_cache } from "next/cache";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BookOpenIcon,
  PlusIcon,
} from "@heroicons/react/24/outline";
import HomeNavbar from "@/components/HomeNavbar";
import { FlipWords } from "@/components/ui/FlipWords";
import { formatMoney } from "@/lib/pricing";
import { PRODUCT_CATEGORIES, catalogHref, normalizeProductCategory } from "@/lib/product-categories";
import { getHomeProducts } from "@/lib/products-catalog";
import AffiliateDemo from "./AffiliateDemo";
import AffiliateSectionLink from "./AffiliateSectionLink";
import s from "./home.module.css";

export const revalidate = 60;

const getCachedHomeProducts = unstable_cache(getHomeProducts, ["home-products"], {
  revalidate: 60,
  tags: ["products"],
});

const learningWords = ["programar.", "cocinar.", "reparar.", "vender."];
const browseHref = catalogHref("", "todos");
const steps = [
  ["Elegí qué recomendar", "Creá tu cuenta gratis y explorá los productos digitales disponibles."],
  ["Compartí tu enlace", "Generá tu link de afiliado y compartilo junto con tu recomendación."],
  ["Ganá una comisión", "Si una persona compra desde tu enlace y la venta se confirma, se genera tu comisión."],
];
const faqs = [
  ["¿Cómo compro un producto digital?", "Elegí un producto del catálogo y seleccioná Comprar ahora. Después completá tus datos y elegí uno de los medios de pago disponibles."],
  ["¿Cuándo recibo el acceso?", "Cada producto indica cómo y cuándo vas a recibir el acceso una vez confirmado el pago. Al comprar, usá un correo al que tengas acceso."],
  ["¿Registrarme como afiliado tiene algún costo?", "No. Crear tu cuenta como afiliado en Afilink es gratis."],
  ["¿Cómo gano comisiones?", "Compartís tu enlace de afiliado. Cuando alguien compra desde él y la venta se confirma, se genera una comisión para vos. Podés seguir tus enlaces, ventas y comisiones desde tu panel."],
  ["¿Cuánto puedo ganar?", "Depende de la comisión del producto y de las ventas confirmadas que lleguen desde tu enlace. Revisá la comisión disponible antes de elegir qué promocionar. El registro por sí solo no genera ingresos."],
  ["¿Tengo que crear mi propio producto?", "No. Elegís entre los productos digitales disponibles en Afilink y los recomendás con tu propio enlace."],
  ["¿Qué hago después de crear mi cuenta?", "Explorá los productos, elegí uno que conozcas y que le pueda servir a tu público, generá tu enlace y empezá a compartirlo con una recomendación clara."],
];

export default async function Home() {
  const products = await getCachedHomeProducts().catch((error) => {
    console.error("Error al cargar los productos de inicio", error);
    return [];
  });
  return (
    <>
      <HomeNavbar />
      <main className={s.home} id="inicio" lang="es">
        <section className={s.hero} aria-labelledby="hero-title">
          <div className={`${s.wrap} ${s.heroContent}`}>
            <p className={s.eyebrow}>Productos digitales</p>
            <h1 id="hero-title">
              Aprendé a <span className="sr-only">tu ritmo.</span>
              <span className={s.flipSlot} aria-hidden="true">
                <FlipWords words={learningWords} duration={2600} className={s.flipWords} />
              </span>
            </h1>
            <p className={s.heroDescription}>
              Encontrá cursos o ebooks para aprender a tu ritmo, desde cómo preparar postres hasta cómo reparar celulares.
            </p>
            <div className={s.heroActions}>
              <Link className={s.button} href={browseHref}>
                Explorar productos <ArrowRightIcon className={s.arrow} aria-hidden="true" />
              </Link>
              <AffiliateSectionLink />
            </div>
          </div>
        </section>

        <section className={s.catalog} id="beneficios" aria-labelledby="catalog-title">
          <div className={`${s.wrap} ${s.catalogPanel}`}>
            <div className={s.catalogHeading}>
              <div className={s.sectionHeading}>
                <h2 id="catalog-title">Productos destacados</h2>
                <p>Revisá qué incluye cada producto y cómo acceder antes de comprar.</p>
              </div>
              <Link className={s.textLink} href={browseHref}>
                Explorar el catálogo de Afilink <ArrowRightIcon className={s.arrow} aria-hidden="true" />
              </Link>
            </div>
            {products.length > 0 ? (
              <div className={s.products}>
                {products.map((product) => {
                  const category = normalizeProductCategory(product.category);
                  const categoryLabel = PRODUCT_CATEGORIES.find(({ value }) => value === category)?.label ?? "Producto digital";
                  const description = product.desc?.trim();

                  return (
                    <article key={product.id}>
                      <Link className={s.product} href={`/products/${product.id}`}>
                        <div className={s.productVisual}>
                          {product.imageUrl ? (
                            <Image
                              src={product.imageUrl}
                              alt=""
                              fill
                              unoptimized
                              className={s.productPhoto}
                            />
                          ) : (
                            <BookOpenIcon className={s.productPlaceholder} aria-hidden="true" />
                          )}
                        </div>
                        <div className={s.productInfo}>
                          <p className={s.productType}>{categoryLabel}</p>
                          <h3>{product.name}</h3>
                          {description && <p className={s.productDescription}>{description}</p>}
                          <div className={s.productFooter}>
                            <strong>{formatMoney(product.price)} UYU</strong>
                            <span>Ver producto <ArrowUpRightIcon className={s.arrow} aria-hidden="true" /></span>
                          </div>
                        </div>
                      </Link>
                    </article>
                  );
                })}
              </div>
            ) : (
              <p className={s.catalogEmpty}>Por el momento no hay productos destacados para mostrar.</p>
            )}
          </div>
        </section>

        <section className={s.affiliate} id="como-funciona" aria-labelledby="how-title" tabIndex={-1}>
          <div className={`${s.wrap} ${s.sectionHeading} ${s.affiliateHeading}`}>
            <p className={s.eyebrow}>Programa de afiliados</p>
            <h2 id="how-title">Recomendá productos y ganá comisiones.</h2>
            <p>Si alguien compra desde tu enlace y la venta se confirma, ganás una comisión.</p>
          </div>
          <div className={`${s.wrap} ${s.affiliateStage}`}>
            <AffiliateDemo />
          </div>
          <div className={`${s.wrap} ${s.affiliatePanel}`}>
            <ol className={s.steps} role="list">
              {steps.map(([title, description], i) => (
                <li key={title}>
                  <span className={s.stepNumber} aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className={s.affiliateAction}>
              <Link className={s.button} href="/register">
                Registrarme como afiliado <ArrowRightIcon className={s.arrow} aria-hidden="true" />
              </Link>
              <p>El registro es gratis y no necesitás crear un producto propio.</p>
            </div>
          </div>
        </section>

        <section className={`${s.faq} ${s.section} ${s.wrap}`} id="faq" aria-labelledby="faq-title">
          <div className={s.sectionHeading}>
            <h2 id="faq-title">Preguntas frecuentes</h2>
            <p>Sobre la compra de productos digitales y el programa de afiliados.</p>
          </div>
          <div className={s.questions}>
            {faqs.map(([question, answer], i) => (
              <details key={question} open={i === 0}>
                <summary>{question}<PlusIcon aria-hidden="true" /></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
