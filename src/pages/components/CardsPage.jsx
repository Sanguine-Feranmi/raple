import PageHeader from '../../components/ui/PageHeader';
import ImageCard  from '../../components/ui/cards/ImageCard';
import IconCard   from '../../components/ui/cards/IconCard';
import ColorCard  from '../../components/ui/cards/ColorCard';

export default function CardsPage() {
  return (
    <div>
      <PageHeader title="Cards" breadcrumb={['Home', 'Components', 'Cards']} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <ImageCard variant="bottom-content"   />
        <ImageCard variant="overlay"          />
        <ImageCard variant="image-only-links" links={['Card Link', 'Another Card Link']} />
        <ImageCard variant="dark-text"        links={['Card Link']} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {[1, 2, 3].map(i => <IconCard key={i} />)}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <ColorCard variant="light"     title="Light Card Title"     />
        <ColorCard variant="dark"      title="Dark Card Title"      />
        <ColorCard variant="primary"   title="Primary Card Title"   />
        <ColorCard variant="secondary" title="Secondary Card Title" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <ColorCard variant="success" title="Success Card Title" />
        <ColorCard variant="warning" title="Warning Card Title" />
        <ColorCard variant="danger"  title="Danger Card Title"  />
      </div>
    </div>
  );
}
