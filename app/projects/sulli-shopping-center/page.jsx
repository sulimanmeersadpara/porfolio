import Image from "next/image";
import Link from "next/link";
import { FaArrowLeft, FaArrowRight, FaExternalLinkAlt } from "react-icons/fa";

export const metadata = {
  title: "Sulli Shopping Center | Project Case Study",
  description:
    "Explore Sulli Shopping Center, a Django e-commerce platform with product variants, checkout, customer accounts, and staff tools.",
};

const workflowScreens = [
  {
    src: "/sulli_home_page_with_products_and_filtrations.png",
    title: "Product catalogue",
    description: "Browse products with category, gender, and price filters.",
  },
  {
    src: "/sulli_products_detail_page_where_products_varients_size_varients_and_related_products_are.png",
    title: "Product details",
    description: "Review product information, available variants, and related items.",
  },
  {
    src: "/sulli_add_to_cart_page.png",
    title: "Shopping cart",
    description: "Check selected products and quantities before checkout.",
  },
  {
    src: "/sulli_place_order_page_where_custoemr_is_entering_his_city_and_postel_code_and_address._if_he_select_a_city_all_postel_codes_comes_automatically_in_down_select_box_of_that_city.png",
    title: "Delivery details",
    description: "Choose a city and postal area, then add a phone number and address.",
  },
  {
    src: "/sulli_after_shipping_and_giving_addresses_and_deleviry_details_this_page_show_for_payment.png",
    title: "Payment step",
    description: "Review delivery charges and the payment option for the order.",
  },
  {
    src: "/sulli_after_payment_completion_online_the%20customer_redirect_here_it_is_order_completion_inform_page_from_customer_side.png",
    title: "Order confirmation",
    description: "See the completed order, items, total, and delivery information.",
  },
  {
    src: "/sulli_login_page_with_email_password_authentication_and_google_social.png.png",
    title: "Customer sign in",
    description: "Sign in with an email and password or use Google sign-in.",
  },
  {
    src: "/sulli_regester_page_with_email_password_email_otp.png",
    title: "Account registration",
    description: "Create an account and verify the email address with a code.",
  },
  {
    src: "/sulli_email_in_customer_account_after_order_completion.png",
    title: "Order email",
    description: "Receive an email with order details and a delivery code.",
  },
  {
    src: "/sulli_rating_page_after_order_completion.png",
    title: "Customer reviews",
    description: "Rate an item and leave feedback after an order is completed.",
  },
  {
    src: "/sulli_admin-employees-dashbaord-admin-can-see-all-cards-but-employees-can-see-given-permission-cards-only.png",
    title: "Staff dashboard",
    description: "Open store tools based on the staff account and its access.",
  },
  {
    src: "/sulli_products-manipulation_page.png",
    title: "Product management",
    description: "Manage the product catalogue from staff pages.",
  },
  {
    src: "/sulli_products_insertion_form.png",
    title: "Product setup",
    description: "Add product details such as name, description, category, and price range.",
  },
  {
    src: "/sulli_product-variants-menipulations.png",
    title: "Variant management",
    description: "Manage the sellable size and colour combinations for a product.",
  },
  {
    src: "/sulli_product_varients_images_insertion.png",
    title: "Variant images",
    description: "Add images to product variants for the customer product page.",
  },
  {
    src: "/sulli_orders_main_page_where_incompleted_orders_can_show.png",
    title: "Active orders",
    description: "Review orders waiting for staff fulfilment.",
  },
  {
    src: "/sulli_order_page_which_can_see_admin_or_permission_employee.png",
    title: "Order fulfilment",
    description: "Review order items, delivery details, and fulfilment actions.",
  },
  {
    src: "/sulli_permission_assigning_page_where_admin_can_assign_permissions_to_employees.png",
    title: "Employee permissions",
    description: "Assign supported product and order permissions to employees.",
  },
];

export default function SulliShoppingCenterPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#08090d] text-[#f4f0e8]">
      <div className="pointer-events-none fixed inset-0 -z-0 bg-[radial-gradient(ellipse_at_12%_8%,rgba(186,151,87,.16),transparent_35%),radial-gradient(ellipse_at_85%_38%,rgba(76,103,76,.12),transparent_32%)]" />
      <div className="relative mx-auto max-w-[1320px] px-5 pb-20 pt-7 sm:px-8 lg:px-12">
        <nav className="flex items-center justify-between border-b border-white/10 pb-5">
          <Link className="inline-flex items-center gap-2 text-sm text-[#c5bdac] transition hover:text-white" href="/#projects">
            <FaArrowLeft aria-hidden="true" /> Back to portfolio
          </Link>
          <span className="text-xs font-semibold uppercase tracking-[.24em] text-[#d6b879]">Project case study</span>
        </nav>

        <section className="grid gap-12 py-14 lg:grid-cols-[.85fr_1.15fr] lg:items-center lg:py-24">
          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[.28em] text-[#d6b879]">Sulli Shopping Center · Full-stack commerce</p>
            <h1 className="max-w-[680px] text-5xl font-semibold leading-[.98] tracking-[-.055em] sm:text-7xl">
              Thoughtful picks.
              <span className="mt-2 block font-serif italic font-normal text-[#d6b879]">Everyday style.</span>
            </h1>
            <p className="mt-7 max-w-[580px] text-base leading-8 text-[#b9b5ab] sm:text-lg">
              Sulli is an online store built to take customers from product discovery to a
              confirmed order, while giving staff the tools to manage products, delivery, and
              fulfilment in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                className="inline-flex min-h-12 items-center gap-3 rounded-full bg-[#d6b879] px-6 text-sm font-bold text-[#17150f] transition hover:bg-[#ead39f]"
                href="https://sullimeer.pythonanywhere.com/"
                target="_blank"
                rel="noreferrer"
              >
                View live project <FaExternalLinkAlt aria-hidden="true" className="text-xs" />
              </a>
              <a className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/15 px-6 text-sm font-semibold text-[#e5e0d4] transition hover:border-[#d6b879]/60" href="#screens">
                Explore the screens <FaArrowRight aria-hidden="true" className="text-xs" />
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-2">
              {["Django", "Python", "PostgreSQL", "Customer storefront", "Staff dashboard"].map((tag) => (
                <span className="rounded-full border border-white/10 bg-white/[.035] px-3 py-2 text-xs text-[#cec8bb]" key={tag}>{tag}</span>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-3 rounded-[28px] border border-[#d6b879]/20" />
            <div className="relative overflow-hidden rounded-[22px] border border-white/10 bg-[#11130f] shadow-[0_28px_90px_rgba(0,0,0,.5)]">
              <Image
                className="aspect-[1.65] w-full object-cover"
                src="/sulli.png"
                alt="Sulli Shopping Center storefront preview"
                width={1920}
                height={896}
                priority
                unoptimized
              />
              <div className="flex items-center justify-between gap-4 border-t border-white/10 px-5 py-4">
                <span className="text-sm font-medium text-[#eee7d8]">A complete online shopping journey</span>
                <span className="text-xs text-[#a7a092]">Customer + staff experiences</span>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 border-y border-white/10 py-7 sm:grid-cols-3">
          <div className="p-3"><span className="text-xs uppercase tracking-[.2em] text-[#9d988d]">01 / Discover</span><p className="mt-3 text-lg font-semibold">Find the right product</p><p className="mt-2 text-sm leading-6 text-[#aaa69c]">Browse the catalogue, search, filter, and explore product details.</p></div>
          <div className="p-3 sm:border-x sm:border-white/10 sm:px-7"><span className="text-xs uppercase tracking-[.2em] text-[#9d988d]">02 / Order</span><p className="mt-3 text-lg font-semibold">Checkout with clarity</p><p className="mt-2 text-sm leading-6 text-[#aaa69c]">Choose a variant, set delivery details, review charges, and confirm.</p></div>
          <div className="p-3"><span className="text-xs uppercase tracking-[.2em] text-[#9d988d]">03 / Operate</span><p className="mt-3 text-lg font-semibold">Give staff useful tools</p><p className="mt-2 text-sm leading-6 text-[#aaa69c]">Manage products, employee access, and orders through staff pages.</p></div>
        </section>

        <section className="grid gap-12 py-16 lg:grid-cols-[.7fr_1.3fr] lg:py-24">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.26em] text-[#d6b879]">The experience</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-.035em] sm:text-4xl">One store, two connected ways to use it.</h2>
            <p className="mt-5 text-sm leading-7 text-[#aaa69c]">Customers get a guided shopping and checkout flow. Store staff get a separate workspace for day-to-day catalogue and order tasks.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <article className="rounded-2xl border border-white/10 bg-white/[.035] p-6">
              <span className="text-xs uppercase tracking-[.2em] text-[#d6b879]">For customers</span>
              <h3 className="mt-4 text-xl font-semibold">From browse to confirmation</h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-[#b7b2a7]">
                <li>Product catalogue with search, category, gender, and price filters.</li>
                <li>Product pages with images, related products, and in-stock size and colour options.</li>
                <li>Account registration with email verification, email/password sign-in, and Google sign-in.</li>
                <li>Cart, delivery address, delivery timing, payment step, and order confirmation.</li>
                <li>Order email and a review task after staff complete the order.</li>
              </ul>
            </article>
            <article className="rounded-2xl border border-white/10 bg-white/[.035] p-6">
              <span className="text-xs uppercase tracking-[.2em] text-[#d6b879]">For store staff</span>
              <h3 className="mt-4 text-xl font-semibold">Tools for store operations</h3>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-[#b7b2a7]">
                <li>Create and update products, categories, variants, prices, stock, and images.</li>
                <li>Set up cities and delivery areas with postal codes and delivery charges.</li>
                <li>Manage employee accounts and assign supported product or order permissions.</li>
                <li>Review active orders and complete fulfilment, including stock updates.</li>
                <li>Handle customer ratings and reviews after an order is completed.</li>
              </ul>
            </article>
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-[#10110e] p-6 sm:p-9">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.25em] text-[#d6b879]">Behind the product</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-.04em]">A catalogue designed around real variants.</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-[#aaa69c]">A product holds shared information; each sellable size and colour combination has its own price and stock. Product images can be attached to the product and its variants.</p>
          </div>
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl bg-white/[.04] p-4"><span className="text-xs text-[#d6b879]">PRODUCT</span><p className="mt-2 text-sm leading-6 text-[#d1ccc1]">Name, description, company, category, gender, price range, and rating.</p></div>
            <div className="rounded-xl bg-white/[.04] p-4"><span className="text-xs text-[#d6b879]">VARIANT</span><p className="mt-2 text-sm leading-6 text-[#d1ccc1]">A size and colour combination with its own price, sale status, and stock.</p></div>
            <div className="rounded-xl bg-white/[.04] p-4"><span className="text-xs text-[#d6b879]">DELIVERY</span><p className="mt-2 text-sm leading-6 text-[#d1ccc1]">City and postal-area choices connect addresses to delivery charges.</p></div>
            <div className="rounded-xl bg-white/[.04] p-4"><span className="text-xs text-[#d6b879]">FULFILMENT</span><p className="mt-2 text-sm leading-6 text-[#d1ccc1]">Order completion records fulfilment and reduces variant stock.</p></div>
          </div>
        </section>

        <section id="screens" className="py-16 sm:py-24">
          <div className="mb-9 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.25em] text-[#d6b879]">Product walkthrough</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-.04em] sm:text-4xl">Screens from the store.</h2>
            </div>
            <p className="max-w-lg text-sm leading-6 text-[#aaa69c]">A look at the customer journey and the staff tools behind the storefront.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {workflowScreens.map((screen, index) => (
              <figure className="overflow-hidden rounded-2xl border border-white/10 bg-[#11120f]" key={screen.src}>
                <div className="flex aspect-[1.5] items-center justify-center bg-[#171812] p-3">
                  <Image
                    className="max-h-full w-full object-contain"
                    src={screen.src}
                    alt={`${screen.title} screen from Sulli Shopping Center`}
                    width={1440}
                    height={960}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    unoptimized
                  />
                </div>
                <figcaption className="border-t border-white/10 p-4">
                  <span className="text-[10px] uppercase tracking-[.2em] text-[#d6b879]">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 font-semibold">{screen.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-[#aaa69c]">{screen.description}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <aside className="rounded-2xl border border-[#d6b879]/25 bg-[#17150f] p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[.24em] text-[#d6b879]">Demo scope</p>
          <h2 className="mt-3 text-xl font-semibold">A portfolio project, not a production payment system.</h2>
          <p className="mt-3 max-w-4xl text-sm leading-7 text-[#b7b2a7]">The online payment step uses the JazzCash sandbox. The current callback does not independently verify a signed provider response or confirm the amount, so this payment flow should not be treated as production-ready. The project guide also notes that some staff permission checks and delivery charge limits are incomplete.</p>
        </aside>

        <footer className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <Link className="inline-flex items-center gap-2 text-sm text-[#c5bdac] transition hover:text-white" href="/#projects"><FaArrowLeft aria-hidden="true" /> Back to all projects</Link>
          <a className="inline-flex items-center gap-2 text-sm font-semibold text-[#d6b879] transition hover:text-[#f0d79f]" href="https://sullimeer.pythonanywhere.com/" target="_blank" rel="noreferrer">View live project <FaExternalLinkAlt aria-hidden="true" className="text-xs" /></a>
        </footer>
      </div>
    </main>
  );
}
