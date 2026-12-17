export const REQUIRED_KEYS = [
    "fw_status",
    "wk_expm1_builtin", "wk_JSFunction_m_function",
    "wk_POP_RDI_RET", "wk_POP_RSI_RET", "wk_POP_RDX_RET", "wk_POP_RCX_RET",
    "wk_POP_RAX_RET", "wk_POP_R8_RET", "wk_POP_R9_RET", "wk_LEAVE_RET",
    "wk_MOV_QWORD_PTR_RDI_RAX_RET",
    "wk_MOV_RDI_RSI_30_CALL", "wk_POP_RAX_MOV_RAX_JMP_18",
    "wk_PUSH_RBP_MOV_RBP_RSP_10", "wk_MOV_RDI_RAX_8_CALL_20",
    "wk_MOV_RDX_RAX_18_CALL_10", "wk_PUSH_RDX_POP_RSP_RET",
    "pivot_view_sp", "wk_ArrayBuffer_m_impl", "wk_ArrayBuffer_m_contents_m_data",
    "wk___imp___error", "k__error",
    "k_scan_stage1", "k_scan_stage2",
    "k_evf_cv", "k_sysent_661", "k_jmp_rsi",
];
export const OPTIONAL_KEYS = [
    "k_stubs", "wk___imp_pthread_create", "k_pthread_create",

    "kpatch",

    "alias_of",
];

export const PS4 = {
    "11.00": {

        fw_status: "state=proven step4q=90/0 reboot=0 kernel_rvas=5/5-vs-dump",

        wk_expm1_builtin:      0x2193f30,

        wk_JSFunction_m_function: 0x28,

        wk_CSSFontFace_vtable: 0x3627aa8,

        wk___imp___error:      0x36e1c68,
        k__error:              0x3370,
        wk___imp_strerror:     0x36e1c98,
        c_strerror:            0x10d00,

        wk_POP_RDI_RET:        0x357a0,
        wk_POP_RAX_RET:        0x4e6a9,

        wk_MOV_RDI_RSI_30_CALL:       0x24dae58,

        wk_POP_RAX_MOV_RAX_JMP_18:    0x11d5d53,

        wk_PUSH_RBP_MOV_RBP_RSP_10:   0x2f1890,

        wk_MOV_RDI_RAX_8_CALL_20:     0x41a81,

        wk_MOV_RDX_RAX_18_CALL_10:    0x90ffe6,

        wk_PUSH_RDX_POP_RSP_RET:      0x1cc607a,

        wk_MOV_QWORD_PTR_RDI_RAX_RET: 0x97db,
        wk_LEAVE_RET:                 0x31f9d,

        wk_POP_RSI_RET:        0x249e2,
        wk_POP_RDX_RET:        0x10d11,
        wk_POP_RCX_RET:        0x71617,

        wk_POP_R8_RET:         0xe53a2,
        wk_POP_R9_RET:         0x6403a1,

        pivot_view_sp:                0x18,

        wk_ArrayBuffer_m_impl:        0x10,

        wk_ArrayBuffer_m_contents_m_data: 0x10,

        k_getpid:                     0x1b280,

        k_scan_stage1:                0x40000,
        k_scan_stage2:                0x60000,

        k_evf_cv:                     0x7fc26f,
        k_sysent_661:                 0x1109350,
        k_jmp_rsi:                    0x71a21,
    },

    "11.50": {
        fw_status: "state=proven step4q=90/0 reboot=0 webkit=step7-20/20-x2 "
            + "kernel_rvas=untested-vs-dump kstr_residue=0x318",

        wk_expm1_builtin:                  0x2587bd0,
        wk_JSFunction_m_function:          0x28,

        wk_POP_RDI_RET:                    0x2445241,
        wk_POP_RSI_RET:                    0x2503c9e,
        wk_POP_RDX_RET:                    0x24cfa22,
        wk_POP_RCX_RET:                    0x24c7ebf,
        wk_POP_RAX_RET:                    0x2554e3f,
        wk_POP_R8_RET:                     0x23bb4bd,
        wk_POP_R9_RET:                     0x1c2cda1,
        wk_LEAVE_RET:                      0x23c3790,
        wk_MOV_QWORD_PTR_RDI_RAX_RET:      0x2445d1a,

        wk_MOV_RDI_RSI_30_CALL:            0x29609f8,
        wk_POP_RAX_MOV_RAX_JMP_18:         0x1c8bbc3,
        wk_PUSH_RBP_MOV_RBP_RSP_10:        0x1645270,
        wk_MOV_RDI_RAX_8_CALL_20:          0x1e3f795,
        wk_MOV_RDX_RAX_18_CALL_10:         0x1dea16a,
        wk_PUSH_RDX_POP_RSP_RET:           0x2abe00a,

        pivot_view_sp:                     0x38,
        wk_ArrayBuffer_m_impl:             0x10,
        wk_ArrayBuffer_m_contents_m_data:  0x10,

        wk___imp___error:                  0x3cbcc98,
        k__error:                          0x183c0,

        wk___imp_pthread_create:           0x3cbdbb8,
        k_pthread_create:                  0xa1d0,

        k_stubs: {
            3: 0x2c170,
            4: 0x2b8d0,
            5: 0x2b970,
            6: 0x2d620,
            20: 0x2cb70,
            23: 0x2b6f0,
            24: 0x2d5e0,
            25: 0x2b4d0,
            30: 0x2c9d0,
            54: 0x2cff0,
            92: 0x2b650,
            97: 0x2d050,
            98: 0x2b5f0,
            104: 0x2d380,
            105: 0x2b490,
            106: 0x2d480,
            118: 0x2b2f0,
            135: 0x2c280,
            240: 0x2d4c0,
            331: 0x2c6b0,
            432: 0x2b510,
            466: 0x2cc70,
            487: 0x2ba80,
            488: 0x2bd10,
            538: 0x2b430,
            539: 0x2b4f0,
            544: 0x2beb0,
            545: 0x2ca30,
            632: 0x2d090,
            633: 0x2d840,
            662: 0x2ccb0,
            663: 0x2c3e0,
            664: 0x2d740,
            666: 0x2d540,
            669: 0x2bdf0,
        },
        k_scan_stage1:                     0x40000,
        k_scan_stage2:                     0x60000,

        k_evf_cv:                          0x784318,
        k_sysent_661:                      0x110a760,
        k_jmp_rsi:                         0x704d5,

    },
    "12.00": {
        fw_status: "state=UNTESTED-on-hardware webkit=offline-from-sprx "
            + "anchor=findcaller-validated-on-11.50 "
            + "kernel_rvas=verified-vs-kernel_1202.elf kpatch=10/10-sites-verified",

        wk_expm1_builtin:                   0x2585090,
        wk_JSFunction_m_function:           0x28,

        wk_POP_RDI_RET:                     0x4902f,
        wk_POP_RSI_RET:                     0x10e37,
        wk_POP_RDX_RET:                     0xf7a,
        wk_POP_RCX_RET:                     0x53c0b,
        wk_POP_RAX_RET:                     0x22f53,
        wk_POP_R8_RET:                      0x22f52,
        wk_POP_R9_RET:                      0x60b6c1,
        wk_LEAVE_RET:                       0x11823,
        wk_MOV_QWORD_PTR_RDI_RAX_RET:       0x2b5cb,
        wk_PUSH_RDX_POP_RSP_RET:            0x2abb03a,
        wk_MOV_RDI_RSI_30_CALL:             0x295dcd8,
        wk_POP_RAX_MOV_RAX_JMP_18:          0x8e4873,
        wk_PUSH_RBP_MOV_RBP_RSP_10:         0x285e10,
        wk_MOV_RDI_RAX_8_CALL_20:           0x6c7b0d,
        wk_MOV_RDX_RAX_18_CALL_10:          0xd37cca,

        pivot_view_sp:                      0x38,
        wk_ArrayBuffer_m_impl:              0x10,
        wk_ArrayBuffer_m_contents_m_data:   0x10,

        wk___imp___error:                   0x3cbcc48,
        k__error:                           0x299c0,
        wk___imp_pthread_create:            0x3cbdb80,
        k_pthread_create:                   0x24e00,

        k_stubs: {
            3: 0x2c160,
            4: 0x2b8c0,
            5: 0x2b960,
            6: 0x2d610,
            20: 0x2cb60,
            23: 0x2b6e0,
            24: 0x2d5d0,
            25: 0x2b4c0,
            30: 0x2c9c0,
            54: 0x2cfe0,
            92: 0x2b640,
            97: 0x2d040,
            98: 0x2b5e0,
            104: 0x2d370,
            105: 0x2b480,
            106: 0x2d470,
            118: 0x2b2e0,
            135: 0x2c270,
            240: 0x2d4b0,
            331: 0x2c6a0,
            432: 0x2b500,
            466: 0x2cc60,
            487: 0x2ba70,
            488: 0x2bd00,
            538: 0x2b420,
            539: 0x2b4e0,
            544: 0x2bea0,
            545: 0x2ca20,
            632: 0x2d080,
            633: 0x2d830,
            662: 0x2cca0,
            663: 0x2c3d0,
            664: 0x2d730,
            666: 0x2d530,
            669: 0x2bde0,
        },
        k_scan_stage1:                      0x40000,
        k_scan_stage2:                      0x60000,

        k_evf_cv:                           0x784798,
        k_sysent_661:                       0x110a760,
        k_jmp_rsi:                          0x47b31,
    },
    "13.00": {
        fw_status: "state=proven step10=32/0-x3 reboot=0 webkit=step7-20/20 anchor=findcaller kernel_rvas=verified-on-hardware kpatch=1300.bin-10-sites-verified bug=poops",

        wk_expm1_builtin:                   0x2586880,
        wk_JSFunction_m_function:           0x28,

        wk_POP_RDI_RET:                     0x5c480,
        wk_POP_RSI_RET:                     0x6e45e,
        wk_POP_RDX_RET:                     0x12c5ba,
        wk_POP_RCX_RET:                     0x1bade,
        wk_POP_RAX_RET:                     0x10504,
        wk_POP_R8_RET:                      0x9b311,
        wk_POP_R9_RET:                      0x1dcfb1,
        wk_LEAVE_RET:                       0x182f7,
        wk_MOV_QWORD_PTR_RDI_RAX_RET:       0x548b,
        wk_PUSH_RDX_POP_RSP_RET:            0x2abccaa,
        wk_MOV_RDI_RSI_30_CALL:             0x295f948,
        wk_POP_RAX_MOV_RAX_JMP_18:          0x1d989e3,
        wk_PUSH_RBP_MOV_RBP_RSP_10:         0x25bae0,
        wk_MOV_RDI_RAX_8_CALL_20:           0x4a0406,
        wk_MOV_RDX_RAX_18_CALL_10:          0x1ec3ada,

        pivot_view_sp:                      0x38,
        wk_ArrayBuffer_m_impl:              0x10,
        wk_ArrayBuffer_m_contents_m_data:   0x10,

        wk___imp___error:                   0x3cb8cc8,
        wk___imp_memcmp:                    0x3cb8f90,
        k__error:                           0x26420,
        wk___imp_pthread_create:            0x3cb9c00,
        k_pthread_create:                   0x10110,
        k_pause_mutex_internal:             0x35d90,
        k_smp_flag:                         0x8deb0,

        k_stubs: {
            3: 0x2c170,
            4: 0x2b8d0,
            5: 0x2b970,
            6: 0x2d620,
            20: 0x2cb70,
            23: 0x2b6f0,
            24: 0x2d5e0,
            25: 0x2b4d0,
            30: 0x2c9d0,
            54: 0x2cff0,
            92: 0x2b650,
            97: 0x2d050,
            98: 0x2b5f0,
            104: 0x2d380,
            105: 0x2b490,
            106: 0x2d480,
            118: 0x2b2f0,
            135: 0x2c280,
            240: 0x2d4c0,
            331: 0x2c6b0,
            432: 0x2b510,
            466: 0x2cc70,
            487: 0x2ba80,
            488: 0x2bd10,
            538: 0x2b430,
            539: 0x2b4f0,
            544: 0x2beb0,
            545: 0x2ca30,
            632: 0x2d090,
            633: 0x2d840,
            662: 0x2ccb0,
            663: 0x2c3e0,
            664: 0x2d740,
            666: 0x2d540,
            669: 0x2bdf0,
        },
        k_scan_stage1:                      0x40000,
        k_scan_stage2:                      0x60000,

        k_kl_lock:                          0xe6c20,

        k_evf_cv:                           0x0,
        k_sysent_661:                       0x110a760,
        k_jmp_rsi:                          0x47b31,
    },
    "13.50": {

        fw_status: "state=UNTESTED-on-hardware bug=poops "
            + "webkit=same-build-as-13.00-verified-15/15-gadgets+2/2-imports "
            + "libkernel=derived-control-passed-35/35 "
            + "kernel=k_kl_lock-carried-from-13.00-SELF-CHECKING "
            + "blob=patches/1352.bin-BUILT-FROM-THE-13.52-IMAGE-NEVER-RUN "
            + "note=no-13.5x-kernel-bug-exists-so-stage9-is-unreachable-today",

        wk_expm1_builtin:                    0x2586880,
        wk_JSFunction_m_function:            0x28,
        wk_POP_RDI_RET:                      0x5c480,
        wk_POP_RSI_RET:                      0x6e45e,
        wk_POP_RDX_RET:                      0x12c5ba,
        wk_POP_RCX_RET:                      0x1bade,
        wk_POP_RAX_RET:                      0x10504,
        wk_POP_R8_RET:                       0x9b311,
        wk_POP_R9_RET:                       0x1dcfb1,
        wk_LEAVE_RET:                        0x182f7,
        wk_MOV_QWORD_PTR_RDI_RAX_RET:        0x548b,
        wk_PUSH_RDX_POP_RSP_RET:             0x2abccaa,
        wk_MOV_RDI_RSI_30_CALL:              0x295f948,
        wk_POP_RAX_MOV_RAX_JMP_18:           0x1d989e3,
        wk_PUSH_RBP_MOV_RBP_RSP_10:          0x25bae0,
        wk_MOV_RDI_RAX_8_CALL_20:            0x4a0406,
        wk_MOV_RDX_RAX_18_CALL_10:           0x1ec3ada,
        pivot_view_sp:                       0x38,
        wk_ArrayBuffer_m_impl:               0x10,
        wk_ArrayBuffer_m_contents_m_data:    0x10,
        wk___imp___error:                    0x3cb8cc8,
        wk___imp_memcmp:                     0x3cb8f90,
        wk___imp_pthread_create:             0x3cb9c00,

        k__error:                            0x1a0f0,
        k_pthread_create:                    0x21790,
        k_pause_mutex_internal:              0x35d90,
        k_smp_flag:                          0x8deb0,
        k_scan_stage1:                       0x40000,
        k_scan_stage2:                       0x60000,
        k_stubs: {
            3: 0x2c170, 4: 0x2b8d0, 5: 0x2b970, 6: 0x2d620,
            20: 0x2cb70, 23: 0x2b6f0, 24: 0x2d5e0, 25: 0x2b4d0,
            30: 0x2c9d0, 54: 0x2cff0, 92: 0x2b650, 97: 0x2d050,
            98: 0x2b5f0, 104: 0x2d380, 105: 0x2b490, 106: 0x2d480,
            118: 0x2b2f0, 135: 0x2c280, 240: 0x2d4c0, 331: 0x2c6b0,
            432: 0x2b510, 466: 0x2cc70, 487: 0x2ba80, 488: 0x2bd10,
            538: 0x2b430, 539: 0x2b4f0, 544: 0x2beb0, 545: 0x2ca30,
            632: 0x2d090, 633: 0x2d840, 662: 0x2ccb0, 663: 0x2c3e0,
            664: 0x2d740, 666: 0x2d540, 669: 0x2bdf0,
        },

        k_kl_lock:                           0xe6c20,

        k_evf_cv:                            0,

        k_sysent_661:                       0x110a760,
        k_jmp_rsi:                          0x4d6d0,
        kpatch:                             "1350.bin",
    },
    "12.50": {
        fw_status: "state=UNTESTED-on-hardware "
            + "webkit=addfw-from-decrypted-12.50-modules (15/15 gadgets, 35/35 stubs) "
            + "anchor=findcaller-offline (self-check reproduces the known 11.50 and "
            + "12.00 anchors) "
            + "kernel_rvas=asserted-by-supplied-table UNVERIFIED (no 12.50 kernel dump; "
            + "equal to 13.00's row, which came from the same table) "
            + "kpatch=1250.bin bug=poops",

        wk_expm1_builtin:                   0x2585110,
        wk_JSFunction_m_function:           0x28,

        wk_POP_RDI_RET:                     0x4902f,
        wk_POP_RSI_RET:                     0x10e37,
        wk_POP_RDX_RET:                     0x771ea,
        wk_POP_RCX_RET:                     0x5def9,
        wk_POP_RAX_RET:                     0x22f53,
        wk_POP_R8_RET:                      0x22f52,
        wk_POP_R9_RET:                      0x60b6c1,
        wk_LEAVE_RET:                       0x77caa,
        wk_MOV_QWORD_PTR_RDI_RAX_RET:       0x2b5cb,
        wk_PUSH_RDX_POP_RSP_RET:            0x2abb0ba,
        wk_MOV_RDI_RSI_30_CALL:             0x295dd58,
        wk_POP_RAX_MOV_RAX_JMP_18:          0x8e4873,
        wk_PUSH_RBP_MOV_RBP_RSP_10:         0x285e10,
        wk_MOV_RDI_RAX_8_CALL_20:           0x6c7b0d,
        wk_MOV_RDX_RAX_18_CALL_10:          0xd37cca,

        pivot_view_sp:                      0x38,
        wk_ArrayBuffer_m_impl:              0x10,
        wk_ArrayBuffer_m_contents_m_data:   0x10,

        wk___imp___error:                   0x3cb4c48,
        k__error:                           0xd9d0,
        wk___imp_pthread_create:            0x3cb5b80,
        k_pthread_create:                   0x23d20,

        k_stubs: {
            3: 0x2c160,
            4: 0x2b8c0,
            5: 0x2b960,
            6: 0x2d610,
            20: 0x2cb60,
            23: 0x2b6e0,
            24: 0x2d5d0,
            25: 0x2b4c0,
            30: 0x2c9c0,
            54: 0x2cfe0,
            92: 0x2b640,
            97: 0x2d040,
            98: 0x2b5e0,
            104: 0x2d370,
            105: 0x2b480,
            106: 0x2d470,
            118: 0x2b2e0,
            135: 0x2c270,
            240: 0x2d4b0,
            331: 0x2c6a0,
            432: 0x2b500,
            466: 0x2cc60,
            487: 0x2ba70,
            488: 0x2bd00,
            538: 0x2b420,
            539: 0x2b4e0,
            544: 0x2bea0,
            545: 0x2ca20,
            632: 0x2d080,
            633: 0x2d830,
            662: 0x2cca0,
            663: 0x2c3d0,
            664: 0x2d730,
            666: 0x2d530,
            669: 0x2bde0,
        },
        k_scan_stage1:                      0x40000,
        k_scan_stage2:                      0x60000,

        k_evf_cv:                           0x0,
        k_sysent_661:                       0x110a760,
        k_jmp_rsi:                          0x47b31,
        k_kl_lock:                          0xe6c20,
    },
};

PS4["12.02"] = Object.assign({}, PS4["12.00"], {
    alias_of: "12.00",
    fw_status: "state=UNTESTED-on-hardware shares=12.00 "
        + "kernel_rvas=verified-vs-kernel_1202.elf (this firmware) "
        + "kpatch=1200.bin-10-sites-verified bug=lapse",
    kpatch: "1200.bin",
});

PS4["12.52"] = Object.assign({}, PS4["12.50"], {
    alias_of: "12.50",
    fw_status: "state=UNTESTED-on-hardware shares=12.50 "
        + "webkit=assumed-identical-to-12.50 (no 12.52 module dump) "
        + "kernel_rvas=asserted-by-supplied-table UNVERIFIED "
        + "kpatch=1250.bin bug=poops",
    kpatch: "1250.bin",
});

PS4["13.52"] = Object.assign({}, PS4["13.50"], {
    alias_of: "13.50",
    fw_status: "state=UNTESTED-on-hardware shares=13.50 "
        + "webkit=assumed-identical-to-13.50 (no 13.52 module dump) "
        + "kernel=1352.bin-built-from-THIS-firmware-image-25/25-sites-verified "
        + "note=Poops-is-patched-on-13.5x-so-stage9-is-unreachable-until-a-"
        + "13.5x-kernel-bug-exists",

    kpatch: "1352.bin",
});

PS4["14.00"] = {

    fw_status: "state=DEVICE-CONFIRMED-2026-09-19 pass=6 fail=0 "
        + "device=uid=1-pid=72-webkit@82088c000-libkernel@82e518000-"
        + "arbitrary-read-canary-0x1352a11e-write-canary-0x534f4e59-restored-"
        + "35/35-stubs-accepted-0-rejected-15/15-gadgets-gated-"
        + "chain-own-scan-found-296-stubs-max-677 "
        + "dump=J02699045-verified-against-the-14.00-kernel "
        + "webkit=BYTE-IDENTICAL-to-13.50-sha256-48fa2ace-16/16-gadgets-re-read "
        + "libkernel=J0269904-re-derived-k__error+k_pthread_create-by-NID-"
        + "35/35-stub-control-all-stubs-exactly-minus-16 "
        + "kernel=1400.bin-27/27-sites-derived-TWICE-from-13.50-and-13.52-"
        + "triangle-closes-28/28-NEVER-EXECUTED "
        + "note=NO-ring-0-route-exists-on-14.00-663-is-gated-by-nreq==1-so-the-"
        + "kernel-stages-are-unreachable-this-row-buys-USERLAND-and-RECON-ONLY",

    wk_expm1_builtin:                    0x2586880,
    wk_JSFunction_m_function:            0x28,
    wk_POP_RDI_RET:                      0x5c480,
    wk_POP_RSI_RET:                      0x6e45e,
    wk_POP_RDX_RET:                      0x12c5ba,
    wk_POP_RCX_RET:                      0x1bade,
    wk_POP_RAX_RET:                      0x10504,
    wk_POP_R8_RET:                       0x9b311,
    wk_POP_R9_RET:                       0x1dcfb1,
    wk_LEAVE_RET:                        0x182f7,
    wk_MOV_QWORD_PTR_RDI_RAX_RET:        0x548b,
    wk_PUSH_RDX_POP_RSP_RET:             0x2abccaa,
    wk_MOV_RDI_RSI_30_CALL:              0x295f948,
    wk_POP_RAX_MOV_RAX_JMP_18:           0x1d989e3,
    wk_PUSH_RBP_MOV_RBP_RSP_10:          0x25bae0,
    wk_MOV_RDI_RAX_8_CALL_20:            0x4a0406,
    wk_MOV_RDX_RAX_18_CALL_10:           0x1ec3ada,
    pivot_view_sp:                       0x38,
    wk_ArrayBuffer_m_impl:               0x10,
    wk_ArrayBuffer_m_contents_m_data:    0x10,
    wk___imp___error:                    0x3cb8cc8,
    wk___imp_memcmp:                     0x3cb8f90,
    wk___imp_pthread_create:             0x3cb9c00,

    k__error:                            0x25e70,
    k_pthread_create:                    0x214d0,
    k_pause_mutex_internal:              0x35d80,
    k_scan_stage1:                       0x40000,
    k_scan_stage2:                       0x60000,
    k_stubs: {
        3: 0x2c160, 4: 0x2b8c0, 5: 0x2b960, 6: 0x2d610,
        20: 0x2cb60, 23: 0x2b6e0, 24: 0x2d5d0, 25: 0x2b4c0,
        30: 0x2c9c0, 54: 0x2cfe0, 92: 0x2b640, 97: 0x2d040,
        98: 0x2b5e0, 104: 0x2d370, 105: 0x2b480, 106: 0x2d470,
        118: 0x2b2e0, 135: 0x2c270, 240: 0x2d4b0, 331: 0x2c6a0,
        432: 0x2b500, 466: 0x2cc60, 487: 0x2ba70, 488: 0x2bd00,
        538: 0x2b420, 539: 0x2b4e0, 544: 0x2bea0, 545: 0x2ca20,
        632: 0x2d080, 633: 0x2d830, 662: 0x2cca0, 663: 0x2c3d0,
        664: 0x2d730, 666: 0x2d530, 669: 0x2bde0,
    },

    k_evf_cv:                            0,
    k_sysent_661:                        0x110a760,

    k_jmp_rsi:                           0x170b46,
    kpatch:                              "1400.bin",
};

PS4["14.02"] = Object.assign({}, PS4["14.00"], {
    alias_of: "14.00",

    kpatch: null,

    fw_status: "state=USERLAND-DEVICE-CONFIRMED-2026-11-05 shares=14.00 "
        + "device=pid=67-webkit@81dce0000-libkernel@81140c000-"
        + "35/35-stubs-seeded-0-rejected-15/15-gadgets-gated-"
        + "stub-scan-50/50-syscall-race-46/46-"
        + "main-thread-pivot-lands-201a19100-exact-pass=5-fail=0 "
        + "webkit=14.00-RVAs-MEASURED-WORKING-on-14.02 "
        + "libkernel=14.00-RVAs-MEASURED-WORKING-on-14.02 "
        + "kernel=DIFFERENT-BUILD-MEASURED-ON-DEVICE-2026-11-05 "
        + "device-kern.version=r230516/release_branches/release_14.020-"
        + "Oct-23-2026-05:24:24 vs our-image=r229779/release_14.000-"
        + "Aug-31-2026 => +737-revisions-and-a-separate-branch "
        + "kpatch=DISABLED-1400.bin-RVAs-ARE-INVALID-HERE "
        + "note=the-27-site-guard-read-is-expected-to-REFUSE-on-this-firmware-"
        + "and-that-is-CORRECT-a-14.020-kernel-image-is-required-before-any-"
        + "kernel-stage-can-run",
});

PS4["14.04"] = Object.assign({}, PS4["14.00"], {
    alias_of: "14.00",

    kpatch: null,
    fw_status: "state=DEVICE-CONFIRMED-2026-12-03 shares=14.00 "
        + "device=pid=66-uid=1-webkit@80de40000-libkernel@821658000-"
        + "model=DG1101SKF84HV-read-canary-0x1352a11e-write-canary-0x534f4e59-"
        + "restored-15/15-gadgets-gated-35/35-stubs-seeded-0-rejected-"
        + "stub-scan-50/50-307ms-syscall-race-46/46-chain-own-scan-296-stubs-"
        + "max-677-main-thread-pivot-lands-20104c1c0-EXACT-pass=6-fail=0 "
        + "device-kern.version=r231040/release_branches/release_14.040-"
        + "Nov-26-2026-05:25:38 == OUR-IMAGE-EXACTLY-first-time-in-this-project-"
        + "the-device-build-matches-the-kernel-ELF-in-hand "
        + "KBASE-LEAK-MEASURED-DEAD=routeLeakProof-x2-and-routeAioImageAnchor(3)-"
        + "all-rc=0-4104B-13msgs-parseComplete-groom-freed=true-"
        + "routeWasNextSyscall=true-yet-heap=0-image=0-bases=0 => "
        + "rt_msg2-bzero(w_tmem)-CONFIRMED-ON-HARDWARE "
        + "sysctl-allowlist-IDENTICAL-to-14.02-10-open-5-refused "
        + "image=REAL-14.04-PUP-sha256-f3516f61-kernel-b715b501-"
        + "webkit=BYTE-IDENTICAL-to-13.50/14.00/14.02-sha256-48fa2ace-"
        + "70255992B-hashed-from-disk "
        + "libkernel=J02702003-hash-DIFFERS-but-84-bytes-total-60-are-build-id-"
        + "digits-in-log-strings-1-is-a-masked-version-immediate-at-rva-33c10-"
        + "0-mismatches-at-any-used-RVA-35/35-stubs-byte-identical "
        + "kernel=1404-IMAGE-IN-HAND-BUT-NO-BLOB-kpatch-DISABLED "
        + "note=BOTH-ENDS-OF-THE-14.02-CHAIN-ARE-CLOSED-ON-14.04-sdma-f_attach-"
        + "gained-a-kn_fp-check-and-rt_msg2-gained-bzero(w_tmem)-so-the-kbase-"
        + "leak-is-patched=>USERLAND-AND-RECON-ONLY-this-row-exists-to-READ-"
        + "the-patches-live-not-to-exploit-them",
});

export function offsetsFor(uaString) {
    const m = (uaString || "").match(/PlayStation\s+4[\/ ](\d+)\.(\d+)/);
    if (!m) return { key: null, off: null };

    const key = m[1] + "." + parseInt(m[2], 16).toString(16).padStart(2, "0");
    return { key, off: PS4[key] || null };
}
