import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\StoryController::index
 * @see app/Http/Controllers/StoryController.php:15
 * @route '/'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StoryController::index
 * @see app/Http/Controllers/StoryController.php:15
 * @route '/'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StoryController::index
 * @see app/Http/Controllers/StoryController.php:15
 * @route '/'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\StoryController::index
 * @see app/Http/Controllers/StoryController.php:15
 * @route '/'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\StoryController::index
 * @see app/Http/Controllers/StoryController.php:15
 * @route '/'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\StoryController::index
 * @see app/Http/Controllers/StoryController.php:15
 * @route '/'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\StoryController::index
 * @see app/Http/Controllers/StoryController.php:15
 * @route '/'
 */
        indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })

    index.form = indexForm
/**
* @see \App\Http\Controllers\StoryController::search
 * @see app/Http/Controllers/StoryController.php:45
 * @route '/books/search'
 */
export const search = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: search.url(options),
    method: 'get',
})

search.definition = {
    methods: ["get","head"],
    url: '/books/search',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StoryController::search
 * @see app/Http/Controllers/StoryController.php:45
 * @route '/books/search'
 */
search.url = (options?: RouteQueryOptions) => {
    return search.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\StoryController::search
 * @see app/Http/Controllers/StoryController.php:45
 * @route '/books/search'
 */
search.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: search.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\StoryController::search
 * @see app/Http/Controllers/StoryController.php:45
 * @route '/books/search'
 */
search.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: search.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\StoryController::search
 * @see app/Http/Controllers/StoryController.php:45
 * @route '/books/search'
 */
    const searchForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: search.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\StoryController::search
 * @see app/Http/Controllers/StoryController.php:45
 * @route '/books/search'
 */
        searchForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: search.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\StoryController::search
 * @see app/Http/Controllers/StoryController.php:45
 * @route '/books/search'
 */
        searchForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: search.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })

    search.form = searchForm
/**
* @see \App\Http\Controllers\StoryController::books
 * @see app/Http/Controllers/StoryController.php:40
 * @route '/chapters/{slug}/books'
 */
export const books = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: books.url(args, options),
    method: 'get',
})

books.definition = {
    methods: ["get","head"],
    url: '/chapters/{slug}/books',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\StoryController::books
 * @see app/Http/Controllers/StoryController.php:40
 * @route '/chapters/{slug}/books'
 */
books.url = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { slug: args }
    }


    if (Array.isArray(args)) {
        args = {
                    slug: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        slug: args.slug,
                }

    return books.definition.url
            .replace('{slug}', parsedArgs.slug.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\StoryController::books
 * @see app/Http/Controllers/StoryController.php:40
 * @route '/chapters/{slug}/books'
 */
books.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: books.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\StoryController::books
 * @see app/Http/Controllers/StoryController.php:40
 * @route '/chapters/{slug}/books'
 */
books.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: books.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\StoryController::books
 * @see app/Http/Controllers/StoryController.php:40
 * @route '/chapters/{slug}/books'
 */
    const booksForm = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: books.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\StoryController::books
 * @see app/Http/Controllers/StoryController.php:40
 * @route '/chapters/{slug}/books'
 */
        booksForm.get = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: books.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\StoryController::books
 * @see app/Http/Controllers/StoryController.php:40
 * @route '/chapters/{slug}/books'
 */
        booksForm.head = (args: { slug: string | number } | [slug: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: books.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })

    books.form = booksForm
const StoryController = { index, search, books }

export default StoryController