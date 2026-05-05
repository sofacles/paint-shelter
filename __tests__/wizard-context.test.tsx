import { expect, test, describe } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useContext } from 'react'
import { WizardContext, WizardProvider } from '@/app/give-away/wizard-context'

const wrapper = ({ children }: { children: React.ReactNode }) => (
    <WizardProvider>{children}</WizardProvider>
)

const useWizard = () => useContext(WizardContext)

describe('Wizard reducer', () => {
    test('initial state has colorPickerActive=false', () => {
        const { result } = renderHook(() => useWizard(), { wrapper })
        expect(result.current.state.colorPickerActive).toBe(false)
    })

    test('SET_FILE_UPLOAD_VISIBLE with cargo="false" activates the color picker', () => {
        const { result } = renderHook(() => useWizard(), { wrapper })
        act(() => {
            result.current.dispatch({ type: 'SET_FILE_UPLOAD_VISIBLE', cargo: 'false' })
        })
        expect(result.current.state.colorPickerActive).toBe(true)
    })

    test('SET_FILE_UPLOAD_VISIBLE with cargo="true" deactivates the color picker', () => {
        const { result } = renderHook(() => useWizard(), { wrapper })
        // First activate it
        act(() => {
            result.current.dispatch({ type: 'SET_FILE_UPLOAD_VISIBLE', cargo: 'false' })
        })
        // Then deactivate
        act(() => {
            result.current.dispatch({ type: 'SET_FILE_UPLOAD_VISIBLE', cargo: 'true' })
        })
        expect(result.current.state.colorPickerActive).toBe(false)
    })

    test('unknown action types leave state unchanged', () => {
        const { result } = renderHook(() => useWizard(), { wrapper })
        const before = result.current.state
        act(() => {
            result.current.dispatch({ type: 'UNKNOWN_ACTION', cargo: 'whatever' })
        })
        expect(result.current.state).toBe(before)
    })
})
