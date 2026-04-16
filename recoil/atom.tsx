import { atom } from "recoil";

export const alertAtom = atom<any>({
    key: 'alert-atom',
    default: {
        show: false,
        type: '',
        message: ''
    },
})
export const totalJobsAtom = atom<any>({
    key: 'total-jobs',
    default: 0,
})
