import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov'],
      reportOnFailure: true,
      include: [
        'src/{reduce,toNumber,filter,isEmpty,slice,toInteger,clamp,upperFirst,chunk,defaultTo}.js',
      ],
      exclude: [
        'src/.internal/**',
        'tests/**',
        'coverage/**',
      ],
    },
  },
})
