<?php

namespace Admi;

/**
 * MaClien
 *
 * @Table(name="ma_clien")
 * @Entity
 */
class MaClien
{
    public function getASClassName()
    {
        return 'Admi.MaClien';
    }

    /**
     * @var string $clave
     *
     * @Column(name="clave", type="string", length=6, nullable=false)
     * @Id
     */
    public $clave;

    /**
     * @var string $descri
     *
     * @Column(name="descri", type="string", length=90, nullable=true)
     */
    public $descri;

    /**
     * @var string $factur
     *
     * @Column(name="factur", type="string", length=50, nullable=true)
     */
    public $factur;

    /**
     * @var string $domici
     *
     * @Column(name="domici", type="string", length=90, nullable=true)
     */
    public $domici;

    /**
     * @var string $coloni
     *
     * @Column(name="coloni", type="string", length=30, nullable=true)
     */
    public $coloni;

    /**
     * @var string $munici
     *
     * @Column(name="munici", type="string", length=3, nullable=true)
     */
    public $munici;

    /**
     * @var string $ciudad
     *
     * @Column(name="ciudad", type="string", length=30, nullable=true)
     */
    public $ciudad;

    /**
     * @var string $estado
     *
     * @Column(name="estado", type="string", length=3, nullable=true)
     */
    public $estado;

    /**
     * @var string $pais
     *
     * @Column(name="pais", type="string", length=3, nullable=true)
     */
    public $pais;

    /**
     * @var string $codpos
     *
     * @Column(name="codpos", type="string", length=5, nullable=true)
     */
    public $codpos;

    /**
     * @var string $telef1
     *
     * @Column(name="telef1", type="string", length=15, nullable=true)
     */
    public $telef1;

    /**
     * @var string $telef2
     *
     * @Column(name="telef2", type="string", length=15, nullable=true)
     */
    public $telef2;

    /**
     * @var string $numfax
     *
     * @Column(name="numfax", type="string", length=15, nullable=true)
     */
    public $numfax;

    /**
     * @var string $extens
     *
     * @Column(name="extens", type="string", length=5, nullable=true)
     */
    public $extens;

    /**
     * @var string $rfc
     *
     * @Column(name="rfc", type="string", length=15, nullable=true)
     */
    public $rfc;

    /**
     * @var string $gergen
     *
     * @Column(name="gergen", type="string", length=40, nullable=true)
     */
    public $gergen;

    /**
     * @var string $gercom
     *
     * @Column(name="gercom", type="string", length=40, nullable=true)
     */
    public $gercom;

    /**
     * @var string $cveTip
     *
     * @Column(name="cve_tip", type="string", length=2, nullable=true)
     */
    public $cveTip;

    /**
     * @var decimal $salact
     *
     * @Column(name="salact", type="decimal", nullable=true)
     */
    public $salact;

    /**
     * @var decimal $salpro
     *
     * @Column(name="salpro", type="decimal", nullable=true)
     */
    public $salpro;

    /**
     * @var Zend_Date $fAlta
     *
     * @Column(name="f_alta", type="date", nullable=true)
     */
    public $fAlta;

    /**
     * @var decimal $limcre
     *
     * @Column(name="limcre", type="decimal", nullable=true)
     */
    public $limcre;

    /**
     * @var string $conPag
     *
     * @Column(name="con_pag", type="string", length=2, nullable=true)
     */
    public $conPag;

    /**
     * @var string $usacns
     *
     * @Column(name="usacns", type="string", length=1, nullable=true)
     */
    public $usacns;

    /**
     * @var string $bloqea
     *
     * @Column(name="bloqea", type="string", length=1, nullable=true)
     */
    public $bloqea;

    /**
     * @var string $chqdev
     *
     * @Column(name="chqdev", type="string", length=1, nullable=true)
     */
    public $chqdev;

    /**
     * @var smallint $numchd
     *
     * @Column(name="numchd", type="smallint", nullable=true)
     */
    public $numchd;

    /**
     * @var string $deschd
     *
     * @Column(name="deschd", type="string", length=50, nullable=true)
     */
    public $deschd;

    /**
     * @var string $moddat
     *
     * @Column(name="moddat", type="string", length=1, nullable=true)
     */
    public $moddat;

    /**
     * @var string $diarev
     *
     * @Column(name="diarev", type="string", length=10, nullable=true)
     */
    public $diarev;

    /**
     * @var string $diapag
     *
     * @Column(name="diapag", type="string", length=10, nullable=true)
     */
    public $diapag;

    /**
     * @var string $cveZon
     *
     * @Column(name="cve_zon", type="string", length=4, nullable=true)
     */
    public $cveZon;

    /**
     * @var string $cveVnd
     *
     * @Column(name="cve_vnd", type="string", length=4, nullable=true)
     */
    public $cveVnd;

    /**
     * @var string $cveCta
     *
     * @Column(name="cve_cta", type="string", length=30, nullable=true)
     */
    public $cveCta;

    /**
     * @var string $cveCen
     *
     * @Column(name="cve_cen", type="string", length=6, nullable=true)
     */
    public $cveCen;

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
     * @var decimal $limCre2
     *
     * @Column(name="lim_cre2", type="decimal", nullable=true)
     */
    public $limCre2;

    /**
     * @var decimal $salAct2
     *
     * @Column(name="sal_act2", type="decimal", nullable=true)
     */
    public $salAct2;

    /**
     * @var string $clasif
     *
     * @Column(name="clasif", type="string", length=6, nullable=true)
     */
    public $clasif;

    /**
     * @var string $permis
     *
     * @Column(name="permis", type="string", length=6, nullable=true)
     */
    public $permis;

    /**
     * @var string $giro
     *
     * @Column(name="giro", type="string", length=6, nullable=true)
     */
    public $giro;

    /**
     * @var string $cveMon
     *
     * @Column(name="cve_mon", type="string", length=2, nullable=true)
     */
    public $cveMon;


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
     * Set factur
     *
     * @param string $factur
     */
    public function setFactur($factur)
    {
        $this->factur = $factur;
    }

    /**
     * Get factur
     *
     * @return string $factur
     */
    public function getFactur()
    {
        return $this->factur;
    }

    /**
     * Set domici
     *
     * @param string $domici
     */
    public function setDomici($domici)
    {
        $this->domici = $domici;
    }

    /**
     * Get domici
     *
     * @return string $domici
     */
    public function getDomici()
    {
        return $this->domici;
    }

    /**
     * Set coloni
     *
     * @param string $coloni
     */
    public function setColoni($coloni)
    {
        $this->coloni = $coloni;
    }

    /**
     * Get coloni
     *
     * @return string $coloni
     */
    public function getColoni()
    {
        return $this->coloni;
    }

    /**
     * Set munici
     *
     * @param string $munici
     */
    public function setMunici($munici)
    {
        $this->munici = $munici;
    }

    /**
     * Get munici
     *
     * @return string $munici
     */
    public function getMunici()
    {
        return $this->munici;
    }

    /**
     * Set ciudad
     *
     * @param string $ciudad
     */
    public function setCiudad($ciudad)
    {
        $this->ciudad = $ciudad;
    }

    /**
     * Get ciudad
     *
     * @return string $ciudad
     */
    public function getCiudad()
    {
        return $this->ciudad;
    }

    /**
     * Set estado
     *
     * @param string $estado
     */
    public function setEstado($estado)
    {
        $this->estado = $estado;
    }

    /**
     * Get estado
     *
     * @return string $estado
     */
    public function getEstado()
    {
        return $this->estado;
    }

    /**
     * Set pais
     *
     * @param string $pais
     */
    public function setPais($pais)
    {
        $this->pais = $pais;
    }

    /**
     * Get pais
     *
     * @return string $pais
     */
    public function getPais()
    {
        return $this->pais;
    }

    /**
     * Set codpos
     *
     * @param string $codpos
     */
    public function setCodpos($codpos)
    {
        $this->codpos = $codpos;
    }

    /**
     * Get codpos
     *
     * @return string $codpos
     */
    public function getCodpos()
    {
        return $this->codpos;
    }

    /**
     * Set telef1
     *
     * @param string $telef1
     */
    public function setTelef1($telef1)
    {
        $this->telef1 = $telef1;
    }

    /**
     * Get telef1
     *
     * @return string $telef1
     */
    public function getTelef1()
    {
        return $this->telef1;
    }

    /**
     * Set telef2
     *
     * @param string $telef2
     */
    public function setTelef2($telef2)
    {
        $this->telef2 = $telef2;
    }

    /**
     * Get telef2
     *
     * @return string $telef2
     */
    public function getTelef2()
    {
        return $this->telef2;
    }

    /**
     * Set numfax
     *
     * @param string $numfax
     */
    public function setNumfax($numfax)
    {
        $this->numfax = $numfax;
    }

    /**
     * Get numfax
     *
     * @return string $numfax
     */
    public function getNumfax()
    {
        return $this->numfax;
    }

    /**
     * Set extens
     *
     * @param string $extens
     */
    public function setExtens($extens)
    {
        $this->extens = $extens;
    }

    /**
     * Get extens
     *
     * @return string $extens
     */
    public function getExtens()
    {
        return $this->extens;
    }

    /**
     * Set rfc
     *
     * @param string $rfc
     */
    public function setRfc($rfc)
    {
        $this->rfc = $rfc;
    }

    /**
     * Get rfc
     *
     * @return string $rfc
     */
    public function getRfc()
    {
        return $this->rfc;
    }

    /**
     * Set gergen
     *
     * @param string $gergen
     */
    public function setGergen($gergen)
    {
        $this->gergen = $gergen;
    }

    /**
     * Get gergen
     *
     * @return string $gergen
     */
    public function getGergen()
    {
        return $this->gergen;
    }

    /**
     * Set gercom
     *
     * @param string $gercom
     */
    public function setGercom($gercom)
    {
        $this->gercom = $gercom;
    }

    /**
     * Get gercom
     *
     * @return string $gercom
     */
    public function getGercom()
    {
        return $this->gercom;
    }

    /**
     * Set cveTip
     *
     * @param string $cveTip
     */
    public function setCveTip($cveTip)
    {
        $this->cveTip = $cveTip;
    }

    /**
     * Get cveTip
     *
     * @return string $cveTip
     */
    public function getCveTip()
    {
        return $this->cveTip;
    }

    /**
     * Set salact
     *
     * @param decimal $salact
     */
    public function setSalact($salact)
    {
        $this->salact = $salact;
    }

    /**
     * Get salact
     *
     * @return decimal $salact
     */
    public function getSalact()
    {
        return $this->salact;
    }

    /**
     * Set salpro
     *
     * @param decimal $salpro
     */
    public function setSalpro($salpro)
    {
        $this->salpro = $salpro;
    }

    /**
     * Get salpro
     *
     * @return decimal $salpro
     */
    public function getSalpro()
    {
        return $this->salpro;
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

    /**
     * Set limcre
     *
     * @param decimal $limcre
     */
    public function setLimcre($limcre)
    {
        $this->limcre = $limcre;
    }

    /**
     * Get limcre
     *
     * @return decimal $limcre
     */
    public function getLimcre()
    {
        return $this->limcre;
    }

    /**
     * Set conPag
     *
     * @param string $conPag
     */
    public function setConPag($conPag)
    {
        $this->conPag = $conPag;
    }

    /**
     * Get conPag
     *
     * @return string $conPag
     */
    public function getConPag()
    {
        return $this->conPag;
    }

    /**
     * Set usacns
     *
     * @param string $usacns
     */
    public function setUsacns($usacns)
    {
        $this->usacns = $usacns;
    }

    /**
     * Get usacns
     *
     * @return string $usacns
     */
    public function getUsacns()
    {
        return $this->usacns;
    }

    /**
     * Set bloqea
     *
     * @param string $bloqea
     */
    public function setBloqea($bloqea)
    {
        $this->bloqea = $bloqea;
    }

    /**
     * Get bloqea
     *
     * @return string $bloqea
     */
    public function getBloqea()
    {
        return $this->bloqea;
    }

    /**
     * Set chqdev
     *
     * @param string $chqdev
     */
    public function setChqdev($chqdev)
    {
        $this->chqdev = $chqdev;
    }

    /**
     * Get chqdev
     *
     * @return string $chqdev
     */
    public function getChqdev()
    {
        return $this->chqdev;
    }

    /**
     * Set numchd
     *
     * @param smallint $numchd
     */
    public function setNumchd($numchd)
    {
        $this->numchd = $numchd;
    }

    /**
     * Get numchd
     *
     * @return smallint $numchd
     */
    public function getNumchd()
    {
        return $this->numchd;
    }

    /**
     * Set deschd
     *
     * @param string $deschd
     */
    public function setDeschd($deschd)
    {
        $this->deschd = $deschd;
    }

    /**
     * Get deschd
     *
     * @return string $deschd
     */
    public function getDeschd()
    {
        return $this->deschd;
    }

    /**
     * Set moddat
     *
     * @param string $moddat
     */
    public function setModdat($moddat)
    {
        $this->moddat = $moddat;
    }

    /**
     * Get moddat
     *
     * @return string $moddat
     */
    public function getModdat()
    {
        return $this->moddat;
    }

    /**
     * Set diarev
     *
     * @param string $diarev
     */
    public function setDiarev($diarev)
    {
        $this->diarev = $diarev;
    }

    /**
     * Get diarev
     *
     * @return string $diarev
     */
    public function getDiarev()
    {
        return $this->diarev;
    }

    /**
     * Set diapag
     *
     * @param string $diapag
     */
    public function setDiapag($diapag)
    {
        $this->diapag = $diapag;
    }

    /**
     * Get diapag
     *
     * @return string $diapag
     */
    public function getDiapag()
    {
        return $this->diapag;
    }

    /**
     * Set cveZon
     *
     * @param string $cveZon
     */
    public function setCveZon($cveZon)
    {
        $this->cveZon = $cveZon;
    }

    /**
     * Get cveZon
     *
     * @return string $cveZon
     */
    public function getCveZon()
    {
        return $this->cveZon;
    }

    /**
     * Set cveVnd
     *
     * @param string $cveVnd
     */
    public function setCveVnd($cveVnd)
    {
        $this->cveVnd = $cveVnd;
    }

    /**
     * Get cveVnd
     *
     * @return string $cveVnd
     */
    public function getCveVnd()
    {
        return $this->cveVnd;
    }

    /**
     * Set cveCta
     *
     * @param string $cveCta
     */
    public function setCveCta($cveCta)
    {
        $this->cveCta = $cveCta;
    }

    /**
     * Get cveCta
     *
     * @return string $cveCta
     */
    public function getCveCta()
    {
        return $this->cveCta;
    }

    /**
     * Set cveCen
     *
     * @param string $cveCen
     */
    public function setCveCen($cveCen)
    {
        $this->cveCen = $cveCen;
    }

    /**
     * Get cveCen
     *
     * @return string $cveCen
     */
    public function getCveCen()
    {
        return $this->cveCen;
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
     * Set limCre2
     *
     * @param decimal $limCre2
     */
    public function setLimCre2($limCre2)
    {
        $this->limCre2 = $limCre2;
    }

    /**
     * Get limCre2
     *
     * @return decimal $limCre2
     */
    public function getLimCre2()
    {
        return $this->limCre2;
    }

    /**
     * Set salAct2
     *
     * @param decimal $salAct2
     */
    public function setSalAct2($salAct2)
    {
        $this->salAct2 = $salAct2;
    }

    /**
     * Get salAct2
     *
     * @return decimal $salAct2
     */
    public function getSalAct2()
    {
        return $this->salAct2;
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
     * Set permis
     *
     * @param string $permis
     */
    public function setPermis($permis)
    {
        $this->permis = $permis;
    }

    /**
     * Get permis
     *
     * @return string $permis
     */
    public function getPermis()
    {
        return $this->permis;
    }

    /**
     * Set giro
     *
     * @param string $giro
     */
    public function setGiro($giro)
    {
        $this->giro = $giro;
    }

    /**
     * Get giro
     *
     * @return string $giro
     */
    public function getGiro()
    {
        return $this->giro;
    }

    /**
     * Set cveMon
     *
     * @param string $cveMon
     */
    public function setCveMon($cveMon)
    {
        $this->cveMon = $cveMon;
    }

    /**
     * Get cveMon
     *
     * @return string $cveMon
     */
    public function getCveMon()
    {
        return $this->cveMon;
    }
}