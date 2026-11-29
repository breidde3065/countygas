import { Link, useParams } from 'react-router-dom';
import { useSettings } from '../settings';
import { usePageTitle, waLink } from '../lib';
import { Backdropped } from './blogParts';
import { posts, postBySlug, postDate } from '../blog';
import { PostCard, PostTitle } from './Blog';

export default function BlogPost() {
  const { slug } = useParams();
  const post = postBySlug(slug);
  const { business } = useSettings();
  usePageTitle(post ? post.title : 'Article not found');

  if (!post) {
    return (
      <section className="page-head section-pad">
        <h1>Article <em>not found.</em></h1>
        <p className="page-lead">That article has moved or does not exist.</p>
        <Link className="button button-dark" to="/blog">Back to the journal <span>↗</span></Link>
      </section>
    );
  }

  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  return (
    <>
      <section className="page-head post-head section-pad">
        <Backdropped />
        <Link className="post-back" to="/blog">← The journal</Link>
        <p className="eyebrow">{post.category} · {post.mins} min read</p>
        <h1><PostTitle post={post} /></h1>
        <p className="page-lead">{post.excerpt}</p>
        <p className="post-meta">{postDate(post.date)} · County Gas</p>
      </section>

      <section className="page-body post-body-wrap">
        <article className="post-body">
          {post.body.map((b, i) => {
            if (b.t === 'p') return <p key={i}>{b.x}</p>;
            if (b.t === 'h') return <h2 key={i}>{b.x}</h2>;
            if (b.t === 'ul') return <ul key={i}>{b.x.map((li, j) => <li key={j}>{li}</li>)}</ul>;
            if (b.t === 'ol') return <ol key={i}>{b.x.map((li, j) => <li key={j}>{li}</li>)}</ol>;
            return <aside key={i} className="post-tip"><strong>Good to know</strong>{b.x}</aside>;
          })}

          <div className="panel review-cta">
            <h2 className="panel-title">Need a refill?</h2>
            <p className="panel-note">Order online and your nearest branch will confirm the price and delivery time.</p>
            <div className="review-cta-actions">
              <Link className="button button-dark" to="/order">Order gas <span>↗</span></Link>
              <a className="button button-soft" href={waLink(business.whatsapp, 'Hello County Gas, ')} target="_blank" rel="noopener noreferrer">WhatsApp us <span>→</span></a>
            </div>
          </div>
        </article>

        <div className="block-gap">
          <h2 className="more-title">Keep reading</h2>
          <div className="journal-grid">{more.map((p) => <PostCard key={p.slug} post={p} />)}</div>
        </div>
      </section>
    </>
  );
}
