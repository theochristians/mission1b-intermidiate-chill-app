import { Button } from '../atoms/Button'
import { GoogleIcon } from '../atoms/Icon'

type AuthActionsProps = {
  submitLabel: string
  googleLabel: string
  onGoogle?: () => void
}

export function AuthActions({ submitLabel, googleLabel, onGoogle }: AuthActionsProps) {
  return (
    <div className="flex flex-col items-center gap-1.5 sm:gap-2">
      <Button type="submit" fullWidth>
        {submitLabel}
      </Button>
      <span className="text-xs text-white/60 sm:text-sm">Atau</span>
      <Button type="button" variant="outline" fullWidth icon={<GoogleIcon />} onClick={onGoogle}>
        {googleLabel}
      </Button>
    </div>
  )
}
