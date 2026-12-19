import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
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
const chapters = {
    books: Object.assign(books, books),
}

export default chapters