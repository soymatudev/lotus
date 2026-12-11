<?php

namespace Admi;

/**
 * MaArtic
 *
 * @Table(name="ma_artic")
 * @Entity
 */
class MaArtic
{
    public function getASClassName()
    {
        return 'Admi.MaArtic';
    }

    /**
     * @var string $clave
     *
     * @Column(name="clave", type="string", length=30, nullable=false)
     * @Id
     */
    public $clave;

    /**
     * @var string $descri
     *
     * @Column(name="descri", type="string", length=60, nullable=true)
     */
    public $descri;

    /**
     * @var string $cveEsp
     *
     * @Column(name="cve_esp", type="string", length=3, nullable=true)
     */
    public $cveEsp;

    /**
     * @var string $cveFam
     *
     * @Column(name="cve_fam", type="string", length=3, nullable=true)
     */
    public $cveFam;

    /**
     * @var string $cveLin
     *
     * @Column(name="cve_lin", type="string", length=3, nullable=true)
     */
    public $cveLin;

    /**
     * @var string $monCom
     *
     * @Column(name="mon_com", type="string", length=2, nullable=true)
     */
    public $monCom;

    /**
     * @var string $monVal
     *
     * @Column(name="mon_val", type="string", length=2, nullable=true)
     */
    public $monVal;

    /**
     * @var string $monVta
     *
     * @Column(name="mon_vta", type="string", length=2, nullable=true)
     */
    public $monVta;

    /**
     * @var string $undCom
     *
     * @Column(name="und_com", type="string", length=4, nullable=true)
     */
    public $undCom;

    /**
     * @var smallint $decCom
     *
     * @Column(name="dec_com", type="smallint", nullable=true)
     */
    public $decCom;

    /**
     * @var string $undAlm
     *
     * @Column(name="und_alm", type="string", length=4, nullable=true)
     */
    public $undAlm;

    /**
     * @var smallint $decAlm
     *
     * @Column(name="dec_alm", type="smallint", nullable=true)
     */
    public $decAlm;

    /**
     * @var string $undVta
     *
     * @Column(name="und_vta", type="string", length=4, nullable=true)
     */
    public $undVta;

    /**
     * @var smallint $decVta
     *
     * @Column(name="dec_vta", type="smallint", nullable=true)
     */
    public $decVta;

    /**
     * @var string $undAbo
     *
     * @Column(name="und_abo", type="string", length=4, nullable=true)
     */
    public $undAbo;

    /**
     * @var smallint $decAbo
     *
     * @Column(name="dec_abo", type="smallint", nullable=true)
     */
    public $decAbo;

    /**
     * @var string $clasif
     *
     * @Column(name="clasif", type="string", length=1, nullable=true)
     */
    public $clasif;

    /**
     * @var decimal $fctCa
     *
     * @Column(name="fct_ca", type="decimal", nullable=true)
     */
    public $fctCa;

    /**
     * @var decimal $fctAv
     *
     * @Column(name="fct_av", type="decimal", nullable=true)
     */
    public $fctAv;

    /**
     * @var decimal $fctAb
     *
     * @Column(name="fct_ab", type="decimal", nullable=true)
     */
    public $fctAb;

    /**
     * @var string $impCo1
     *
     * @Column(name="imp_co1", type="string", length=2, nullable=true)
     */
    public $impCo1;

    /**
     * @var string $impCo2
     *
     * @Column(name="imp_co2", type="string", length=2, nullable=true)
     */
    public $impCo2;

    /**
     * @var string $impVe1
     *
     * @Column(name="imp_ve1", type="string", length=2, nullable=true)
     */
    public $impVe1;

    /**
     * @var string $impVe2
     *
     * @Column(name="imp_ve2", type="string", length=2, nullable=true)
     */
    public $impVe2;

    /**
     * @var string $lotes
     *
     * @Column(name="lotes", type="string", length=1, nullable=true)
     */
    public $lotes;

    /**
     * @var string $series
     *
     * @Column(name="series", type="string", length=1, nullable=true)
     */
    public $series;

    /**
     * @var string $invent
     *
     * @Column(name="invent", type="string", length=1, nullable=true)
     */
    public $invent;

    /**
     * @var Zend_Date $fUltcom
     *
     * @Column(name="f_ultcom", type="date", nullable=true)
     */
    public $fUltcom;

    /**
     * @var Zend_Date $fUltven
     *
     * @Column(name="f_ultven", type="date", nullable=true)
     */
    public $fUltven;

    /**
     * @var Zend_Date $fResurt
     *
     * @Column(name="f_resurt", type="date", nullable=true)
     */
    public $fResurt;

    /**
     * @var decimal $exiTot
     *
     * @Column(name="exi_tot", type="decimal", nullable=true)
     */
    public $exiTot;

    /**
     * @var decimal $exiTra
     *
     * @Column(name="exi_tra", type="decimal", nullable=true)
     */
    public $exiTra;

    /**
     * @var decimal $exiCom
     *
     * @Column(name="exi_com", type="decimal", nullable=true)
     */
    public $exiCom;

    /**
     * @var decimal $exiBkc
     *
     * @Column(name="exi_bkc", type="decimal", nullable=true)
     */
    public $exiBkc;

    /**
     * @var decimal $exiBkp
     *
     * @Column(name="exi_bkp", type="decimal", nullable=true)
     */
    public $exiBkp;

    /**
     * @var decimal $expTot
     *
     * @Column(name="exp_tot", type="decimal", nullable=true)
     */
    public $expTot;

    /**
     * @var decimal $expTra
     *
     * @Column(name="exp_tra", type="decimal", nullable=true)
     */
    public $expTra;

    /**
     * @var decimal $expCom
     *
     * @Column(name="exp_com", type="decimal", nullable=true)
     */
    public $expCom;

    /**
     * @var decimal $expBkc
     *
     * @Column(name="exp_bkc", type="decimal", nullable=true)
     */
    public $expBkc;

    /**
     * @var decimal $expBkp
     *
     * @Column(name="exp_bkp", type="decimal", nullable=true)
     */
    public $expBkp;

    /**
     * @var decimal $defNum1
     *
     * @Column(name="def_num1", type="decimal", nullable=true)
     */
    public $defNum1;

    /**
     * @var decimal $defNum2
     *
     * @Column(name="def_num2", type="decimal", nullable=true)
     */
    public $defNum2;

    /**
     * @var decimal $defNum3
     *
     * @Column(name="def_num3", type="decimal", nullable=true)
     */
    public $defNum3;

    /**
     * @var string $defCar1
     *
     * @Column(name="def_car1", type="string", length=30, nullable=true)
     */
    public $defCar1;

    /**
     * @var string $defCar2
     *
     * @Column(name="def_car2", type="string", length=30, nullable=true)
     */
    public $defCar2;

    /**
     * @var string $defCar3
     *
     * @Column(name="def_car3", type="string", length=30, nullable=true)
     */
    public $defCar3;

    /**
     * @var decimal $minCom
     *
     * @Column(name="min_com", type="decimal", nullable=true)
     */
    public $minCom;

    /**
     * @var decimal $minVta
     *
     * @Column(name="min_vta", type="decimal", nullable=true)
     */
    public $minVta;

    /**
     * @var string $clasant
     *
     * @Column(name="clasant", type="string", length=1, nullable=true)
     */
    public $clasant;

    /**
     * @var string $cveUni
     *
     * @Column(name="cve_uni", type="string", length=30, nullable=true)
     */
    public $cveUni;

    /**
     * @var string $presen
     *
     * @Column(name="presen", type="string", length=10, nullable=true)
     */
    public $presen;

    /**
     * @var decimal $alto
     *
     * @Column(name="alto", type="decimal", nullable=true)
     */
    public $alto;

    /**
     * @var decimal $ancho
     *
     * @Column(name="ancho", type="decimal", nullable=true)
     */
    public $ancho;

    /**
     * @var decimal $largo
     *
     * @Column(name="largo", type="decimal", nullable=true)
     */
    public $largo;

    /**
     * @var decimal $pesNet
     *
     * @Column(name="pes_net", type="decimal", nullable=true)
     */
    public $pesNet;

    /**
     * @var decimal $pesBru
     *
     * @Column(name="pes_bru", type="decimal", nullable=true)
     */
    public $pesBru;

    /**
     * @var smallint $pzaCaj
     *
     * @Column(name="pza_caj", type="smallint", nullable=true)
     */
    public $pzaCaj;

    /**
     * @var smallint $cajCam
     *
     * @Column(name="caj_cam", type="smallint", nullable=true)
     */
    public $cajCam;

    /**
     * @var smallint $camTar
     *
     * @Column(name="cam_tar", type="smallint", nullable=true)
     */
    public $camTar;

    /**
     * @var Zend_Date $fAlta
     *
     * @Column(name="f_alta", type="date", nullable=true)
     */
    public $fAlta;


    /**
     * Set clave
     *
     * @param string $clave
     */
    public function setClave($clave)
    {
        $this->clave = $clave;
    }

    /**
     * Get clave
     *
     * @return string $clave
     */
    public function getClave()
    {
        return $this->clave;
    }

    /**
     * Set descri
     *
     * @param string $descri
     */
    public function setDescri($descri)
    {
        $this->descri = $descri;
    }

    /**
     * Get descri
     *
     * @return string $descri
     */
    public function getDescri()
    {
        return $this->descri;
    }

    /**
     * Set cveEsp
     *
     * @param string $cveEsp
     */
    public function setCveEsp($cveEsp)
    {
        $this->cveEsp = $cveEsp;
    }

    /**
     * Get cveEsp
     *
     * @return string $cveEsp
     */
    public function getCveEsp()
    {
        return $this->cveEsp;
    }

    /**
     * Set cveFam
     *
     * @param string $cveFam
     */
    public function setCveFam($cveFam)
    {
        $this->cveFam = $cveFam;
    }

    /**
     * Get cveFam
     *
     * @return string $cveFam
     */
    public function getCveFam()
    {
        return $this->cveFam;
    }

    /**
     * Set cveLin
     *
     * @param string $cveLin
     */
    public function setCveLin($cveLin)
    {
        $this->cveLin = $cveLin;
    }

    /**
     * Get cveLin
     *
     * @return string $cveLin
     */
    public function getCveLin()
    {
        return $this->cveLin;
    }

    /**
     * Set monCom
     *
     * @param string $monCom
     */
    public function setMonCom($monCom)
    {
        $this->monCom = $monCom;
    }

    /**
     * Get monCom
     *
     * @return string $monCom
     */
    public function getMonCom()
    {
        return $this->monCom;
    }

    /**
     * Set monVal
     *
     * @param string $monVal
     */
    public function setMonVal($monVal)
    {
        $this->monVal = $monVal;
    }

    /**
     * Get monVal
     *
     * @return string $monVal
     */
    public function getMonVal()
    {
        return $this->monVal;
    }

    /**
     * Set monVta
     *
     * @param string $monVta
     */
    public function setMonVta($monVta)
    {
        $this->monVta = $monVta;
    }

    /**
     * Get monVta
     *
     * @return string $monVta
     */
    public function getMonVta()
    {
        return $this->monVta;
    }

    /**
     * Set undCom
     *
     * @param string $undCom
     */
    public function setUndCom($undCom)
    {
        $this->undCom = $undCom;
    }

    /**
     * Get undCom
     *
     * @return string $undCom
     */
    public function getUndCom()
    {
        return $this->undCom;
    }

    /**
     * Set decCom
     *
     * @param smallint $decCom
     */
    public function setDecCom($decCom)
    {
        $this->decCom = $decCom;
    }

    /**
     * Get decCom
     *
     * @return smallint $decCom
     */
    public function getDecCom()
    {
        return $this->decCom;
    }

    /**
     * Set undAlm
     *
     * @param string $undAlm
     */
    public function setUndAlm($undAlm)
    {
        $this->undAlm = $undAlm;
    }

    /**
     * Get undAlm
     *
     * @return string $undAlm
     */
    public function getUndAlm()
    {
        return $this->undAlm;
    }

    /**
     * Set decAlm
     *
     * @param smallint $decAlm
     */
    public function setDecAlm($decAlm)
    {
        $this->decAlm = $decAlm;
    }

    /**
     * Get decAlm
     *
     * @return smallint $decAlm
     */
    public function getDecAlm()
    {
        return $this->decAlm;
    }

    /**
     * Set undVta
     *
     * @param string $undVta
     */
    public function setUndVta($undVta)
    {
        $this->undVta = $undVta;
    }

    /**
     * Get undVta
     *
     * @return string $undVta
     */
    public function getUndVta()
    {
        return $this->undVta;
    }

    /**
     * Set decVta
     *
     * @param smallint $decVta
     */
    public function setDecVta($decVta)
    {
        $this->decVta = $decVta;
    }

    /**
     * Get decVta
     *
     * @return smallint $decVta
     */
    public function getDecVta()
    {
        return $this->decVta;
    }

    /**
     * Set undAbo
     *
     * @param string $undAbo
     */
    public function setUndAbo($undAbo)
    {
        $this->undAbo = $undAbo;
    }

    /**
     * Get undAbo
     *
     * @return string $undAbo
     */
    public function getUndAbo()
    {
        return $this->undAbo;
    }

    /**
     * Set decAbo
     *
     * @param smallint $decAbo
     */
    public function setDecAbo($decAbo)
    {
        $this->decAbo = $decAbo;
    }

    /**
     * Get decAbo
     *
     * @return smallint $decAbo
     */
    public function getDecAbo()
    {
        return $this->decAbo;
    }

    /**
     * Set clasif
     *
     * @param string $clasif
     */
    public function setClasif($clasif)
    {
        $this->clasif = $clasif;
    }

    /**
     * Get clasif
     *
     * @return string $clasif
     */
    public function getClasif()
    {
        return $this->clasif;
    }

    /**
     * Set fctCa
     *
     * @param decimal $fctCa
     */
    public function setFctCa($fctCa)
    {
        $this->fctCa = $fctCa;
    }

    /**
     * Get fctCa
     *
     * @return decimal $fctCa
     */
    public function getFctCa()
    {
        return $this->fctCa;
    }

    /**
     * Set fctAv
     *
     * @param decimal $fctAv
     */
    public function setFctAv($fctAv)
    {
        $this->fctAv = $fctAv;
    }

    /**
     * Get fctAv
     *
     * @return decimal $fctAv
     */
    public function getFctAv()
    {
        return $this->fctAv;
    }

    /**
     * Set fctAb
     *
     * @param decimal $fctAb
     */
    public function setFctAb($fctAb)
    {
        $this->fctAb = $fctAb;
    }

    /**
     * Get fctAb
     *
     * @return decimal $fctAb
     */
    public function getFctAb()
    {
        return $this->fctAb;
    }

    /**
     * Set impCo1
     *
     * @param string $impCo1
     */
    public function setImpCo1($impCo1)
    {
        $this->impCo1 = $impCo1;
    }

    /**
     * Get impCo1
     *
     * @return string $impCo1
     */
    public function getImpCo1()
    {
        return $this->impCo1;
    }

    /**
     * Set impCo2
     *
     * @param string $impCo2
     */
    public function setImpCo2($impCo2)
    {
        $this->impCo2 = $impCo2;
    }

    /**
     * Get impCo2
     *
     * @return string $impCo2
     */
    public function getImpCo2()
    {
        return $this->impCo2;
    }

    /**
     * Set impVe1
     *
     * @param string $impVe1
     */
    public function setImpVe1($impVe1)
    {
        $this->impVe1 = $impVe1;
    }

    /**
     * Get impVe1
     *
     * @return string $impVe1
     */
    public function getImpVe1()
    {
        return $this->impVe1;
    }

    /**
     * Set impVe2
     *
     * @param string $impVe2
     */
    public function setImpVe2($impVe2)
    {
        $this->impVe2 = $impVe2;
    }

    /**
     * Get impVe2
     *
     * @return string $impVe2
     */
    public function getImpVe2()
    {
        return $this->impVe2;
    }

    /**
     * Set lotes
     *
     * @param string $lotes
     */
    public function setLotes($lotes)
    {
        $this->lotes = $lotes;
    }

    /**
     * Get lotes
     *
     * @return string $lotes
     */
    public function getLotes()
    {
        return $this->lotes;
    }

    /**
     * Set series
     *
     * @param string $series
     */
    public function setSeries($series)
    {
        $this->series = $series;
    }

    /**
     * Get series
     *
     * @return string $series
     */
    public function getSeries()
    {
        return $this->series;
    }

    /**
     * Set invent
     *
     * @param string $invent
     */
    public function setInvent($invent)
    {
        $this->invent = $invent;
    }

    /**
     * Get invent
     *
     * @return string $invent
     */
    public function getInvent()
    {
        return $this->invent;
    }

    /**
     * Set fUltcom
     *
     * @param date $fUltcom
     */
    public function setFUltcom($fUltcom)
    {
        $this->fUltcom = $fUltcom;
    }

    /**
     * Get fUltcom
     *
     * @return date $fUltcom
     */
    public function getFUltcom()
    {
        return $this->fUltcom;
    }

    /**
     * Set fUltven
     *
     * @param date $fUltven
     */
    public function setFUltven($fUltven)
    {
        $this->fUltven = $fUltven;
    }

    /**
     * Get fUltven
     *
     * @return date $fUltven
     */
    public function getFUltven()
    {
        return $this->fUltven;
    }

    /**
     * Set fResurt
     *
     * @param date $fResurt
     */
    public function setFResurt($fResurt)
    {
        $this->fResurt = $fResurt;
    }

    /**
     * Get fResurt
     *
     * @return date $fResurt
     */
    public function getFResurt()
    {
        return $this->fResurt;
    }

    /**
     * Set exiTot
     *
     * @param decimal $exiTot
     */
    public function setExiTot($exiTot)
    {
        $this->exiTot = $exiTot;
    }

    /**
     * Get exiTot
     *
     * @return decimal $exiTot
     */
    public function getExiTot()
    {
        return $this->exiTot;
    }

    /**
     * Set exiTra
     *
     * @param decimal $exiTra
     */
    public function setExiTra($exiTra)
    {
        $this->exiTra = $exiTra;
    }

    /**
     * Get exiTra
     *
     * @return decimal $exiTra
     */
    public function getExiTra()
    {
        return $this->exiTra;
    }

    /**
     * Set exiCom
     *
     * @param decimal $exiCom
     */
    public function setExiCom($exiCom)
    {
        $this->exiCom = $exiCom;
    }

    /**
     * Get exiCom
     *
     * @return decimal $exiCom
     */
    public function getExiCom()
    {
        return $this->exiCom;
    }

    /**
     * Set exiBkc
     *
     * @param decimal $exiBkc
     */
    public function setExiBkc($exiBkc)
    {
        $this->exiBkc = $exiBkc;
    }

    /**
     * Get exiBkc
     *
     * @return decimal $exiBkc
     */
    public function getExiBkc()
    {
        return $this->exiBkc;
    }

    /**
     * Set exiBkp
     *
     * @param decimal $exiBkp
     */
    public function setExiBkp($exiBkp)
    {
        $this->exiBkp = $exiBkp;
    }

    /**
     * Get exiBkp
     *
     * @return decimal $exiBkp
     */
    public function getExiBkp()
    {
        return $this->exiBkp;
    }

    /**
     * Set expTot
     *
     * @param decimal $expTot
     */
    public function setExpTot($expTot)
    {
        $this->expTot = $expTot;
    }

    /**
     * Get expTot
     *
     * @return decimal $expTot
     */
    public function getExpTot()
    {
        return $this->expTot;
    }

    /**
     * Set expTra
     *
     * @param decimal $expTra
     */
    public function setExpTra($expTra)
    {
        $this->expTra = $expTra;
    }

    /**
     * Get expTra
     *
     * @return decimal $expTra
     */
    public function getExpTra()
    {
        return $this->expTra;
    }

    /**
     * Set expCom
     *
     * @param decimal $expCom
     */
    public function setExpCom($expCom)
    {
        $this->expCom = $expCom;
    }

    /**
     * Get expCom
     *
     * @return decimal $expCom
     */
    public function getExpCom()
    {
        return $this->expCom;
    }

    /**
     * Set expBkc
     *
     * @param decimal $expBkc
     */
    public function setExpBkc($expBkc)
    {
        $this->expBkc = $expBkc;
    }

    /**
     * Get expBkc
     *
     * @return decimal $expBkc
     */
    public function getExpBkc()
    {
        return $this->expBkc;
    }

    /**
     * Set expBkp
     *
     * @param decimal $expBkp
     */
    public function setExpBkp($expBkp)
    {
        $this->expBkp = $expBkp;
    }

    /**
     * Get expBkp
     *
     * @return decimal $expBkp
     */
    public function getExpBkp()
    {
        return $this->expBkp;
    }

    /**
     * Set defNum1
     *
     * @param decimal $defNum1
     */
    public function setDefNum1($defNum1)
    {
        $this->defNum1 = $defNum1;
    }

    /**
     * Get defNum1
     *
     * @return decimal $defNum1
     */
    public function getDefNum1()
    {
        return $this->defNum1;
    }

    /**
     * Set defNum2
     *
     * @param decimal $defNum2
     */
    public function setDefNum2($defNum2)
    {
        $this->defNum2 = $defNum2;
    }

    /**
     * Get defNum2
     *
     * @return decimal $defNum2
     */
    public function getDefNum2()
    {
        return $this->defNum2;
    }

    /**
     * Set defNum3
     *
     * @param decimal $defNum3
     */
    public function setDefNum3($defNum3)
    {
        $this->defNum3 = $defNum3;
    }

    /**
     * Get defNum3
     *
     * @return decimal $defNum3
     */
    public function getDefNum3()
    {
        return $this->defNum3;
    }

    /**
     * Set defCar1
     *
     * @param string $defCar1
     */
    public function setDefCar1($defCar1)
    {
        $this->defCar1 = $defCar1;
    }

    /**
     * Get defCar1
     *
     * @return string $defCar1
     */
    public function getDefCar1()
    {
        return $this->defCar1;
    }

    /**
     * Set defCar2
     *
     * @param string $defCar2
     */
    public function setDefCar2($defCar2)
    {
        $this->defCar2 = $defCar2;
    }

    /**
     * Get defCar2
     *
     * @return string $defCar2
     */
    public function getDefCar2()
    {
        return $this->defCar2;
    }

    /**
     * Set defCar3
     *
     * @param string $defCar3
     */
    public function setDefCar3($defCar3)
    {
        $this->defCar3 = $defCar3;
    }

    /**
     * Get defCar3
     *
     * @return string $defCar3
     */
    public function getDefCar3()
    {
        return $this->defCar3;
    }

    /**
     * Set minCom
     *
     * @param decimal $minCom
     */
    public function setMinCom($minCom)
    {
        $this->minCom = $minCom;
    }

    /**
     * Get minCom
     *
     * @return decimal $minCom
     */
    public function getMinCom()
    {
        return $this->minCom;
    }

    /**
     * Set minVta
     *
     * @param decimal $minVta
     */
    public function setMinVta($minVta)
    {
        $this->minVta = $minVta;
    }

    /**
     * Get minVta
     *
     * @return decimal $minVta
     */
    public function getMinVta()
    {
        return $this->minVta;
    }

    /**
     * Set clasant
     *
     * @param string $clasant
     */
    public function setClasant($clasant)
    {
        $this->clasant = $clasant;
    }

    /**
     * Get clasant
     *
     * @return string $clasant
     */
    public function getClasant()
    {
        return $this->clasant;
    }

    /**
     * Set cveUni
     *
     * @param string $cveUni
     */
    public function setCveUni($cveUni)
    {
        $this->cveUni = $cveUni;
    }

    /**
     * Get cveUni
     *
     * @return string $cveUni
     */
    public function getCveUni()
    {
        return $this->cveUni;
    }

    /**
     * Set presen
     *
     * @param string $presen
     */
    public function setPresen($presen)
    {
        $this->presen = $presen;
    }

    /**
     * Get presen
     *
     * @return string $presen
     */
    public function getPresen()
    {
        return $this->presen;
    }

    /**
     * Set alto
     *
     * @param decimal $alto
     */
    public function setAlto($alto)
    {
        $this->alto = $alto;
    }

    /**
     * Get alto
     *
     * @return decimal $alto
     */
    public function getAlto()
    {
        return $this->alto;
    }

    /**
     * Set ancho
     *
     * @param decimal $ancho
     */
    public function setAncho($ancho)
    {
        $this->ancho = $ancho;
    }

    /**
     * Get ancho
     *
     * @return decimal $ancho
     */
    public function getAncho()
    {
        return $this->ancho;
    }

    /**
     * Set largo
     *
     * @param decimal $largo
     */
    public function setLargo($largo)
    {
        $this->largo = $largo;
    }

    /**
     * Get largo
     *
     * @return decimal $largo
     */
    public function getLargo()
    {
        return $this->largo;
    }

    /**
     * Set pesNet
     *
     * @param decimal $pesNet
     */
    public function setPesNet($pesNet)
    {
        $this->pesNet = $pesNet;
    }

    /**
     * Get pesNet
     *
     * @return decimal $pesNet
     */
    public function getPesNet()
    {
        return $this->pesNet;
    }

    /**
     * Set pesBru
     *
     * @param decimal $pesBru
     */
    public function setPesBru($pesBru)
    {
        $this->pesBru = $pesBru;
    }

    /**
     * Get pesBru
     *
     * @return decimal $pesBru
     */
    public function getPesBru()
    {
        return $this->pesBru;
    }

    /**
     * Set pzaCaj
     *
     * @param smallint $pzaCaj
     */
    public function setPzaCaj($pzaCaj)
    {
        $this->pzaCaj = $pzaCaj;
    }

    /**
     * Get pzaCaj
     *
     * @return smallint $pzaCaj
     */
    public function getPzaCaj()
    {
        return $this->pzaCaj;
    }

    /**
     * Set cajCam
     *
     * @param smallint $cajCam
     */
    public function setCajCam($cajCam)
    {
        $this->cajCam = $cajCam;
    }

    /**
     * Get cajCam
     *
     * @return smallint $cajCam
     */
    public function getCajCam()
    {
        return $this->cajCam;
    }

    /**
     * Set camTar
     *
     * @param smallint $camTar
     */
    public function setCamTar($camTar)
    {
        $this->camTar = $camTar;
    }

    /**
     * Get camTar
     *
     * @return smallint $camTar
     */
    public function getCamTar()
    {
        return $this->camTar;
    }

    /**
     * Set fAlta
     *
     * @param date $fAlta
     */
    public function setFAlta($fAlta)
    {
        $this->fAlta = $fAlta;
    }

    /**
     * Get fAlta
     *
     * @return date $fAlta
     */
    public function getFAlta()
    {
        return $this->fAlta;
    }
}