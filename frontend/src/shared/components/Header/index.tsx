import { Bars3Icon } from '@heroicons/react/24/solid'
import WhiteLogo from "../../../assets/WhiteLogo.svg?react"
import Button from '../Button'
import { cn } from '../../../lib/utils'
import { Link } from 'react-router-dom'
import { useAuthContext } from '@/features/user/hooks/useAuthContext'
import { H3 } from '../typography/Heading'
import defaultPfp from '@assets/DefaultPFP.svg'
import { UserMenu } from './UserMenu'

interface HeaderProps {
    fixedHeader: boolean
}

function Header({ fixedHeader }: HeaderProps) {
    let headerPosition = ""
    if (fixedHeader) {
        headerPosition = "fixed"
    }

    const { user } = useAuthContext()

    return (
        <header className={cn('w-full h-fit flex flex-row justify-between items-center px-4 z-50 backdrop-blur-sm top-0', headerPosition)}>
            <div className='flex flex-row gap-[1em]'>
                <Bars3Icon className='w-10 max-md:w-8 fill-secondary' />
                <Link to={"/"}><WhiteLogo className="w-[3em] max-md:w-[2.2em]" /></Link>
            </div>


            {!user && 
                <div className='flex gap-2'>
                    <Link to={"/users/login"}>
                        <Button className='w-33.75 min-w-fit max-md:w-20 h-[1.8em] max-md:h-[1.7em]'>
                            Entrar
                        </Button>
                    </Link>

                    <Link to={"/users/register"}>
                        <Button className='w-fit px-3 max-md:w-20 h-[1.8em] max-md:h-[1.7em] bg-primary text-secondary shadow'>
                            Cadastrar-se
                        </Button>
                    </Link>
                </div>
            }

            {user && 
                <div className='flex items-center justify-center gap-3'>
                    <Link to={`/user/${user.username}`}>
                        <div className='group flex items-center justify-center gap-4 cursor-pointer'>
                            <figure className='w-10 bg-gray-300/75 p-0.5 border border-secondary rounded-lg'>
                                <img src={user.avatarUrl ? user.avatarUrl : defaultPfp} alt={`${user.username}-avatar`} className='w-full h-auto' />
                            </figure>
                            <H3 className=' group-hover:underline'>{user.username}</H3>
                        </div>
                    </Link>
                    <UserMenu user={user} />
                </div>
            }
            
        </header>
    )
}

export default Header