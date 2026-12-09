import Link from './Link'

interface SeriesPost {
  path: string
  title: string
}

interface Props {
  series: string
  posts: SeriesPost[]
  currentPath: string
}

export default function SeriesNav({ series, posts, currentPath }: Props) {
  const index = posts.findIndex((p) => p.path === currentPath)
  const prev = posts[index - 1]
  const next = posts[index + 1]

  return (
    <nav className="not-prose mb-8 rounded-lg border border-gray-200 p-4 dark:border-gray-700">
      <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">
        시리즈 · {series} ({index + 1}/{posts.length})
      </p>
      <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm">
        {posts.map((p) =>
          p.path === currentPath ? (
            <li key={p.path} className="font-semibold text-gray-900 dark:text-gray-100">
              {p.title}
            </li>
          ) : (
            <li key={p.path}>
              <Link
                href={`/${p.path}`}
                className="text-primary-500 hover:text-primary-600 dark:hover:text-primary-400"
              >
                {p.title}
              </Link>
            </li>
          )
        )}
      </ol>
      {(prev || next) && (
        <div className="mt-4 flex justify-between gap-4 text-sm">
          {prev ? (
            <Link
              href={`/${prev.path}`}
              className="text-primary-500 hover:text-primary-600 dark:hover:text-primary-400"
            >
              &larr; 이전: {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              href={`/${next.path}`}
              className="text-primary-500 hover:text-primary-600 dark:hover:text-primary-400 text-right"
            >
              다음: {next.title} &rarr;
            </Link>
          )}
        </div>
      )}
    </nav>
  )
}
