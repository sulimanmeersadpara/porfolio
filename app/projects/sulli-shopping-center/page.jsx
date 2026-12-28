import Image from "next/image";
import CaseStudy from "../../../components/CaseStudy";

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

const audiences = [
  {
    title: "For customers",
    items: [
      "Product catalogue with search, category, gender, and price filters.",
      "Product pages with images, related products, and in-stock size and colour options.",
      "Account registration with email verification, email/password sign-in, and Google sign-in.",
      "Cart, delivery address, delivery timing, payment step, and order confirmation.",
      "Order email and a review task after staff complete the order.",
    ],
  },
  {
    title: "For store staff",
    items: [
      "Create and update products, categories, variants, prices, stock, and images.",
      "Set up cities and delivery areas with postal codes and delivery charges.",
      "Manage employee accounts and assign supported product or order permissions.",
      "Review active orders and complete fulfilment, including stock updates.",
      "Handle customer ratings and reviews after an order is completed.",
    ],
  },
];

const dataModel = [
  {
    title: "Product",
    text: "Name, description, company, category, gender, price range, and rating.",
  },
  {
    title: "Variant",
    text: "A size and colour combination with its own price, sale status, and stock.",
  },
  {
    title: "Delivery",
    text: "City and postal-area choices connect addresses to delivery charges.",
  },
  {
    title: "Fulfilment",
    text: "Order completion records fulfilment and reduces variant stock.",
  },
];

export default function SulliShoppingCenterPage() {
  return (
    <CaseStudy
      projectId="sulli-shopping-center"
      intro="Sulli is an online store built to take customers from product discovery to a confirmed order, while giving staff the tools to manage products, delivery, and fulfilment in one place."
      storyTitle="A complete online shopping journey"
      previewTitle="The storefront, with catalogue and filters"
      steps={[
        {
          title: "Find the right product",
          text: "Browse the catalogue, search, filter, and explore product details.",
        },
        {
          title: "Checkout with clarity",
          text: "Choose a variant, set delivery details, review charges, and confirm.",
        },
        {
          title: "Give staff useful tools",
          text: "Manage products, employee access, and orders through staff pages.",
        },
      ]}
    >
      <section className="shell section">
        <h2 className="title-xl max-w-5xl">One store, two connected ways to use it</h2>
        <p className="lead mt-6 max-w-3xl">
          Customers get a guided shopping and checkout flow. Store staff get a separate workspace
          for day-to-day catalogue and order tasks.
        </p>
        <div className="mt-14 grid gap-14 md:grid-cols-2 lg:gap-20">
          {audiences.map((audience) => (
            <div key={audience.title}>
              <h3 className="title-lg">{audience.title}</h3>
              <ul className="mt-6 divide-y divide-line border-y border-line">
                {audience.items.map((item) => (
                  <li key={item} className="py-4 text-[17px] leading-relaxed text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <h2 className="title-lg mt-24 max-w-3xl">A catalogue designed around real variants</h2>
        <p className="lead mt-5 max-w-3xl">
          A product holds shared information; each sellable size and colour combination has its own
          price and stock. Product images can be attached to the product and its variants.
        </p>
        <dl className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {dataModel.map((entry) => (
            <div key={entry.title} className="border-t-2 border-indigo pt-4">
              <dt className="text-xl font-semibold tracking-tight">{entry.title}</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-muted">{entry.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="screens" className="section border-t border-line bg-surface">
        <div className="shell">
          <h2 className="title-xl">Screens from the store</h2>
          <p className="lead mt-5 max-w-3xl">
            A look at the customer journey and the staff tools behind the storefront.
          </p>
          <ul className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {workflowScreens.map((screen) => (
              <li key={screen.src}>
                <div className="frame aspect-[4/3]">
                  <Image
                    src={screen.src}
                    alt={`${screen.title} screen from Sulli Shopping Center`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
                    className="object-cover object-top"
                  />
                </div>
                <h3 className="mt-4 text-xl font-semibold tracking-tight">{screen.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
                  {screen.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell py-16 lg:py-20">
        <h2 className="title-lg">A portfolio project, not a production payment system</h2>
        <p className="mt-5 max-w-4xl text-[17px] leading-relaxed text-muted">
          The online payment step uses the JazzCash sandbox. The current callback does not
          independently verify a signed provider response or confirm the amount, so this payment
          flow should not be treated as production-ready. The project guide also notes that some
          staff permission checks and delivery charge limits are incomplete.
        </p>
      </section>
    </CaseStudy>
  );
}
