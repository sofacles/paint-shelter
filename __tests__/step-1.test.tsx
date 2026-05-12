import { expect, test, describe, vi, beforeAll, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import { FormProvider, useForm } from 'react-hook-form'
import Step1 from '@/app/give-away/step-1'
import { WizardProvider } from '@/app/give-away/wizard-context'
import { RgbProvider } from '@/app/give-away/rgb-context-provider'

beforeAll(() => {
    global.URL.createObjectURL = vi.fn(() => 'blob:mock')
})

afterEach(cleanup)

const Wrapper = ({ children }: { children: React.ReactNode }) => {
    const methods = useForm()
    return (
        <RgbProvider>
            <WizardProvider>
                <FormProvider {...methods}>
                    {children}
                </FormProvider>
            </WizardProvider>
        </RgbProvider>
    )
}

const noop = () => { }

describe('Step 1 — Go to Step 2 button', () => {
    test('is disabled initially when no color is picked and no file is selected', () => {
        render(
            <Wrapper>
                <Step1 onDone={noop} onChange={noop} onBlur={noop} />
            </Wrapper>
        )
        expect(screen.getByRole('button', { name: 'Go to Step 2' })).toBeDisabled()
    })

    test('is enabled after a file is selected', () => {
        const { container } = render(
            <Wrapper>
                <Step1 onDone={noop} onChange={noop} onBlur={noop} />
            </Wrapper>
        )
        const fileInput = container.querySelector('input[type="file"]')!
        const file = new File(['paint'], 'paint.jpg', { type: 'image/jpeg' })
        fireEvent.change(fileInput, { target: { files: [file] } })
        expect(screen.getByRole('button', { name: 'Go to Step 2' })).toBeEnabled()
    })

    test('is enabled after a color is picked in the color picker', () => {
        render(
            <Wrapper>
                <Step1 onDone={noop} onChange={noop} onBlur={noop} />
            </Wrapper>
        )
        fireEvent.click(screen.getByTestId('open-color-picker-btn'))
        fireEvent.click(screen.getByTestId('pixel-F07'))
        expect(screen.getByRole('button', { name: 'Go to Step 2' })).toBeEnabled()
    })
})
