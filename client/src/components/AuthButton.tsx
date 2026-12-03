import { FC, ReactNode } from "react";

interface Props {
    children: ReactNode,
    disabled?: boolean
}

const AuthButton: FC<Props> = ({ children, disabled }) => {
    return (
        <>
          <button disabled={disabled ? true : false}>{children}</button>  
        </>
    )
}

export default AuthButton