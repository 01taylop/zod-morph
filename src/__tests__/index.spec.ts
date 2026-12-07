import { helloWorld } from '..'

describe('helloWorld', () => {

  const mockedConsoleLog = jest.spyOn(console, 'log').mockImplementation(text => text)

  it('logs hello world', () => {
    helloWorld()

    expect(mockedConsoleLog).toHaveBeenCalledTimes(1)
    expect(mockedConsoleLog).toHaveBeenCalledWith('Hello, world!')
  })

})
