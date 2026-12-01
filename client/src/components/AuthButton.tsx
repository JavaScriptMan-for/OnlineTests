import { FC, ReactNode } from "react";

interface Props {
    children: ReactNode
}

const AuthButton: FC<Props> = ({ children }) => {
    return (
        <>
          <button type="button">{children}</button>  
        </>
    )
}

export default AuthButton