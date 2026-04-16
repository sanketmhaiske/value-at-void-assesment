'use client'
import { alertAtom } from "@/recoil/atom";
import { useRecoilState } from "recoil";
import { useEffect } from "react";
import { Icon } from "@iconify/react";



export function AlertModal() {
    const [alertModal, setAlertModal] = useRecoilState(alertAtom);
    const show = alertModal.show;
    const type = alertModal.type; // type - success | error | warning 
    const message = alertModal.message;

    useEffect(() => {
        if (!alertModal.show) return;
        const time = setTimeout(() => {
            setAlertModal({ type: '', message: '', show: false });
        }, 4000);
        return () => clearTimeout(time);
    }, [alertModal.show]);

    const btnColor =
        type === 'error'
            ? 'bg-red-700 text-white'
            : type === 'warning'
                ? 'bg-yellow-700 text-white'
                : type === 'success'
                    ? 'bg-green-700 text-white'
                    : 'bg-gray-400 text-gray-900';

    return (
        <section className={`${show ? 'flex' : 'hidden'} justify-center fixed top-8 z-60 w-full`}>
            <div className={`flex pt-8 gap-2 bg-white border border-(--border) w-100 h-40 p-4 rounded-2xl shadow-lg relative animate__animated animate__fadeInUp`}>
                <div className="flex items-start gap-2 w-full">
                    {type === 'warning' &&
                        <figure>
                            <Icon icon="ic:round-warning" width="32" height="32" color="#834913" />
                        </figure>
                    }
                    {type === 'error' &&
                        <figure>
                            <Icon icon="material-symbols-light:error-rounded" width="32" height="32" color="#B91321" />
                        </figure>
                    }
                    {type === 'success' &&
                        <figure>
                            <Icon icon="material-symbols-light:error-rounded" width="32" height="32" color="#068904" />
                        </figure>
                    }
                    <span className="text-sm w-4/5 font-medium mt-1"><strong>{type.slice(0, 1).toUpperCase() + type.slice(1)}</strong>-  {message}</span>
                    <div className="absolute right-0 bottom-4 mx-4">
                        <button
                            onClick={() => setAlertModal({ type: '', message: '', show: false })}
                            className={`${btnColor} text-sm p-2 px-3 font-semibold rounded-sm`}>
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </section>
    )
}