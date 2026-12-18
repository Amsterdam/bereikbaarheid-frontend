import { screen } from '@testing-library/react'
import { generatePath } from 'react-router'
import { describe, it, expect, vi } from 'vitest'

import { withApp } from '../../../test/utils/withApp'
import { getPathTo } from '../../routes'

describe('RoadSectionPage', () => {
  it('renders correctly', async () => {
    const pathToPage = generatePath(getPathTo('ROAD_SECTION_DETAIL_PAGE'), {
      id: 24115,
    })

    withApp(pathToPage)

    // wait until the page is rendered
    await screen.findByText(/Wegvak/)

    // two h1's are rendered: logo & page title
    expect(screen.getAllByRole('heading', { level: 1 })[1]).toHaveTextContent('Wegvak 24115')

    // smoke test map - see if attribution is visible
    expect(await screen.findByText(/VMA/)).toBeInTheDocument()
  })

  it('shows the error page when a road section is not found', async () => {
    const pathToPage = generatePath(getPathTo('ROAD_SECTION_DETAIL_PAGE'), {
      id: 404404,
    })

    withApp(pathToPage)

    // on render of the page, the error is logged to the console.
    vi.spyOn(console, 'error').mockImplementation(() => {})

    // wait until the page is rendered
    await screen.findByText(/Wegvak niet gevonden/)

    expect(screen.getByText(/Wegvak niet gevonden/)).toBeInTheDocument()

    expect(console.error).toHaveBeenCalled()
    // @ts-ignore
    console.error.mockRestore()
  })
})
