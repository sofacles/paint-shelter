import { expect, test, describe, vi, beforeAll, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import { FormProvider, useForm } from 'react-hook-form'
import { WizardProvider } from '@/app/give-away/wizard-context'
import { RgbProvider } from '@/app/give-away/rgb-context-provider'
import GiveAwayForm from '@/app/give-away/give-away-form'

beforeAll(() => {
    global.URL.createObjectURL = vi.fn(() => 'blob:mock')
})

vi.mock('next/navigation', () => ({
    useRouter: () => ({ push: vi.fn() }),
}))

afterEach(cleanup)

const Wrapper = ({ children }: { children: React.ReactNode }) => {
    return (
        <RgbProvider>
            {children}
        </RgbProvider>
    )
}

describe('Color picker → give-away form swatch integration', () => {
    test('clicking a color pixel updates the color swatch background in the give-away form', async () => {
        render(
            <Wrapper>
                <GiveAwayForm />
            </Wrapper>
        )

        // Open the color picker
        const openBtn = screen.getByTestId('open-color-picker-btn')
        fireEvent.click(openBtn)

        // Click a specific color pixel (R=15, G=0, B=7 → hex "F07")
        const pixel = screen.getByTestId('pixel-F07')
        fireEvent.click(pixel)

        // Click OK to close the color picker and return to the summary view
        const okBtn = screen.getByRole('button', { name: 'OK' })
        fireEvent.click(okBtn)

        // Advance to step 2 so the form swatch is visible
        const step2Btn = screen.getByRole('button', { name: 'Go to Step 2' })
        fireEvent.click(step2Btn)

        // Find all color swatches by id — one in color-picker summary, one in give-away-form
        const swatches = document.querySelectorAll('#color-swatch')
        expect(swatches.length).toBeGreaterThanOrEqual(1)

        // The give-away-form swatch (last one) should have the selected color as background
        const formSwatch = swatches[swatches.length - 1] as HTMLElement
        // jsdom normalizes hex to rgb, so #F07 → rgb(255, 0, 119)
        expect(formSwatch.style.background).toBe('rgb(255, 0, 119)')
    })
})


describe('Color picker → ThirdColorControl', () => {
    test('updates selected color when up arrow for blue is picked', async () => {
        render(
            <Wrapper>
                <GiveAwayForm />
            </Wrapper>
        )

        // Open the color picker
        const openBtn = screen.getByTestId('open-color-picker-btn')
        fireEvent.click(openBtn)


        const upBlueButton = screen.getByTitle('increase blue')    //.getByTestId('open-color-picker-btn')
        fireEvent.mouseDown(upBlueButton)

        const rgbDisplay = screen.getByTestId("rgb-display");
        expect(rgbDisplay).toHaveTextContent("778");
    })

    test('updates selected color when down arrow for blue is picked', async () => {
        render(
            <Wrapper>
                <GiveAwayForm />
            </Wrapper>
        )

        // Open the color picker
        const openBtn = screen.getByTestId('open-color-picker-btn')
        fireEvent.click(openBtn)


        const upBlueButton = screen.getByTitle('decrease blue')    //.getByTestId('open-color-picker-btn')
        fireEvent.mouseDown(upBlueButton)

        const rgbDisplay = screen.getByTestId("rgb-display");
        expect(rgbDisplay).toHaveTextContent("776");
    })
});