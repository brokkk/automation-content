import { useState } from 'react';

const sampleFeed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Studio Field Notes</title>
    <item>
      <title>A neighborhood print studio opens its workshop</title>
      <description>A small print studio is hosting an open workshop on making two-color posters.</description>
    </item>
  </channel>
</rss>`;

function readSampleArticle() {
    const feed = new DOMParser().parseFromString(sampleFeed, 'application/xml');
    return {
        source: feed.querySelector('channel > title')?.textContent ?? '',
        title: feed.querySelector('item > title')?.textContent ?? '',
        description: feed.querySelector('item > description')?.textContent ?? '',
    };
}

const sampleCaption = 'Curious how a two-color poster comes together? A neighborhood print studio is opening its workshop to share the process. Bring an idea and see what two inks can do.';

type DemoStatus = 'Draft' | 'Waiting approval' | 'Approved' | 'Rejected';

const primaryButton = 'rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-content disabled:opacity-50';
const secondaryButton = 'rounded-md border border-main px-4 py-2 text-sm font-semibold text-main';

export function PipelineDemoPage() {
    const [article, setArticle] = useState<ReturnType<typeof readSampleArticle> | null>(null);
    const [caption, setCaption] = useState('');
    const [status, setStatus] = useState<DemoStatus | null>(null);

    function reset() {
        setArticle(null);
        setCaption('');
        setStatus(null);
    }

    return (
        <main className="mx-auto flex min-h-screen max-w-4xl flex-col gap-6 px-5 py-12 sm:px-8">
            <header className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-2xl space-y-3">
                    <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Content pipeline demo</h1>
                    <p className="text-secondary">
                        Import a sample RSS item, edit a prepared caption, and make an approval decision.
                        The demo runs in this browser with fictional content and no account.
                    </p>
                </div>
                {article && <button className={secondaryButton} onClick={reset}>Reset demo</button>}
            </header>

            <div className="grid gap-5 md:grid-cols-2">
                <section aria-labelledby="source-heading" className="space-y-4 rounded-xl border border-main p-5">
                    <h2 id="source-heading" className="text-lg font-semibold">RSS source</h2>
                    {article ? (
                        <article className="space-y-2 rounded-lg bg-surface p-4">
                            <p className="text-sm text-muted">{article.source}</p>
                            <h3 className="font-semibold">{article.title}</h3>
                            <p className="text-sm text-secondary">{article.description}</p>
                        </article>
                    ) : (
                        <button className={primaryButton} onClick={() => setArticle(readSampleArticle())}>
                            Import sample RSS
                        </button>
                    )}
                    {article && status === null && (
                        <button className={primaryButton} onClick={() => {
                            setCaption(sampleCaption);
                            setStatus('Draft');
                        }}>
                            Load sample draft
                        </button>
                    )}
                </section>

                <section aria-labelledby="review-heading" className="space-y-4 rounded-xl border border-main p-5">
                    <h2 id="review-heading" className="text-lg font-semibold">Draft and approval</h2>
                    <p role="status" className="text-sm font-semibold">{status ?? 'No draft yet'}</p>
                    {status && (
                        <>
                            <label htmlFor="demo-caption" className="block text-sm font-medium">Caption</label>
                            <textarea
                                id="demo-caption"
                                rows={5}
                                className="w-full rounded-md border border-main bg-main p-3 text-sm text-main"
                                value={caption}
                                readOnly={status !== 'Draft'}
                                onChange={event => setCaption(event.target.value)}
                            />
                        </>
                    )}
                    {status === 'Draft' && (
                        <button
                            className={primaryButton}
                            disabled={!caption.trim()}
                            onClick={() => setStatus('Waiting approval')}
                        >
                            Send for review
                        </button>
                    )}
                    {status === 'Waiting approval' && (
                        <div className="flex flex-wrap gap-2">
                            <button className={primaryButton} onClick={() => setStatus('Approved')}>Approve</button>
                            <button className={secondaryButton} onClick={() => setStatus('Rejected')}>Reject</button>
                        </div>
                    )}
                    {status === 'Rejected' && (
                        <button className={secondaryButton} onClick={() => setStatus('Draft')}>Revise draft</button>
                    )}
                </section>
            </div>
        </main>
    );
}
