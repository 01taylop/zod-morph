import { jest } from '@jest/globals'

import { helloWorld as helloWorldESM } from '../lib/index.js'

const { helloWorld: helloWorldCJS } = await import('../lib/index.cjs')

describe.each([
  ['ESM', helloWorldESM],
  ['CJS', helloWorldCJS],
])('Integration tests - %s', (_format, helloWorld) => {

  const mockedConsoleLog = jest.spyOn(console, 'log').mockImplementation(text => text)

  test('logging hello world', () => {
    helloWorld()

    expect(mockedConsoleLog).toHaveBeenCalledTimes(1)
    expect(mockedConsoleLog).toHaveBeenCalledWith('Hello, world!')
  })

})
