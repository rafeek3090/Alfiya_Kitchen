import PageMeta from '../components/PageMeta';
import MenuTabs from '../components/MenuTabs';
import {
  menuCategories,
  menuItems,
  menuNotice,
  pagesMeta,
} from '../data/restaurant';

export default function MenuPage() {
  return (
    <>
      <PageMeta
        title={pagesMeta.menu.title}
        description={pagesMeta.menu.description}
      />

      <header className="page-header">
        <div className="container">
          <h1 className="page-header__title">The menu</h1>
          <p className="page-header__subtitle">
            Browse our sample starters, mains, desserts, and drinks.
          </p>
        </div>
      </header>

      <section className="section" aria-label="Restaurant menu">
        <div className="container">
          <MenuTabs
            categories={menuCategories}
            items={menuItems}
            notice={menuNotice}
          />
        </div>
      </section>
    </>
  );
}

