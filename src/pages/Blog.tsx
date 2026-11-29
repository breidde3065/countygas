import { Link } from 'react-router-dom';
import { useSettings } from '../settings';
import { usePageTitle, waLink } from '../lib';
import { PageHead } from '../ui';
import { CylinderIcon, FlameMark, ShieldIcon, PinIcon } from '../art';
import { posts, postDate } from '../blog';
import type { Post } from '../blog';

const icons = { cylinder: CylinderIcon, flame: FlameMark, shield: ShieldIcon, pin: PinIcon };

function Cover({ post }: { post: Post }) {
  const Icon = icons[post.icon];
  return (
    <div className={`post-cover cover-${post.cover}`} aria-hidden="true">
      <span className="post-cover-cat">{post.category}</span>
      <Icon className="post-cover-icon" />
      <span className="post-cover-mins">{post.mins} min</span>
    </div>
  );
}

export function PostTitle({ post }: { post: Post }) {
  const [lead] = post.title.split(post.accent);
  return <>{lead}<em>{post.accent}</em></>;
}

export function PostCard({ post }: { post: Post }) {
  return (
    <Link to={`/blog/${post.slug}`} className="post-card">
      <Cover post={post} />
      <div className="post-card-body">
        <p className="post-meta">{postDate(post.date)}</p>
        <h3><PostTitle post={post} /></h3>
        <p>{post.excerpt}</p>
        <span className="post-read">Read the article <span>↗</span></span>
      </div>
    </Link>
  );
}

export default function Blog() {
  usePageTitle('Blog');
  const { business } = useSettings();
  const [first, ...rest] = posts;
  return (
    <>
      <PageHead eyebrow="THE JOURNAL" title={<>Good energy, <em>explained.</em></>} lead="Straight answers from the people who fill your cylinders: sizes, safety, savings and how it all works." />
      <section className="page-body">
        <Link to={`/blog/${first.slug}`} className="blog-featured">
          <Cover post={first} />
          <div className="blog-featured-body">
            <p className="post-meta">Latest · {postDate(first.date)} · {first.mins} min read</p>
            <h2><PostTitle post={first} /></h2>
            <p>{first.excerpt}</p>
            <span className="post-read">Read the article <span>↗</span></span>
          </div>
        </Link>

        <div className="journal-grid block-gap">
          {rest.map((p) => <PostCard key={p.slug} post={p} />)}
        </div>

        <div className="panel review-cta block-gap">
          <h2 className="panel-title">A gas question we have not answered?</h2>
          <p className="panel-note">Ask us. The best questions become the next article.</p>
          <div className="review-cta-actions">
            <a className="button button-dark" href={waLink(business.whatsapp, 'Hello County Gas, I have a question: ')} target="_blank" rel="noopener noreferrer">Ask on WhatsApp <span>↗</span></a>
            <Link className="button button-soft" to="/reviews">Read customer reviews <span>→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
