<?php

namespace Admi;

/**
 * DeVenta
 *
 * @Table(name="de_venta")
 * @Entity
 */
class DeVenta
{
    public function getASClassName()
    {
        return 'Admi.DeVenta';
    }

    /**
     * @var string $cveArt
     *
     * @Column(name="cve_art", type="string", length=30, nullable=false)
     * @Id
     */
    public $cveArt;

    /**
     * @var string $cveAlm
     *
     * @Column(name="cve_alm", type="string", length=3, nullable=false)
     * @Id
     */
    public $cveAlm;

    /**
     * @var string $folio
     *
     * @Column(name="folio", type="string", length=20, nullable=false)
     * @Id
     */
    public $folio;

    /**
     * @var integer $partid
     *
     * @Column(name="partid", type="integer", nullable=false)
     * @Id
     */
    public $partid;

    /**
     * @var date $fMovto
     *
     * @Column(name="f_movto", type="date", nullable=true)
     */
    public $fMovto;

    /**
     * @var string $cveMon
     *
     * @Column(name="cve_mon", type="string", length=2, nullable=true)
     */
    public $cveMon;

    /**
     * @var decimal $cantid
     *
     * @Column(name="cantid", type="decimal", nullable=true)
     */
    public $cantid;

    /**
     * @var decimal $faltan
     *
     * @Column(name="faltan", type="decimal", nullable=true)
     */
    public $faltan;

    /**
     * @var decimal $import
     *
     * @Column(name="import", type="decimal", nullable=true)
     */
    public $import;

    /**
     * @var decimal $descto
     *
     * @Column(name="descto", type="decimal", nullable=true)
     */
    public $descto;

    /**
     * @var decimal $impues
     *
     * @Column(name="impues", type="decimal", nullable=true)
     */
    public $impues;

    /**
     * @var decimal $costo
     *
     * @Column(name="costo", type="decimal", nullable=true)
     */
    public $costo;

    /**
     * @var decimal $costop
     *
     * @Column(name="costop", type="decimal", nullable=true)
     */
    public $costop;

    /**
     * @var decimal $tipCam
     *
     * @Column(name="tip_cam", type="decimal", nullable=true)
     */
    public $tipCam;

    /**
     * @var string $status
     *
     * @Column(name="status", type="string", length=1, nullable=true)
     */
    public $status;

    /**
     * @var string $conApl
     *
     * @Column(name="con_apl", type="string", length=6, nullable=true)
     */
    public $conApl;

    /**
     * @var string $aplica
     *
     * @Column(name="aplica", type="string", length=20, nullable=true)
     */
    public $aplica;

    /**
     * @var string $refere
     *
     * @Column(name="refere", type="string", length=40, nullable=true)
     */
    public $refere;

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
     * @var string $codImp
     *
     * @Column(name="cod_imp", type="string", length=2, nullable=true)
     */
    public $codImp;

    /**
     * @var string $cveVnd
     *
     * @Column(name="cve_vnd", type="string", length=4, nullable=true)
     */
    public $cveVnd;

    /**
     * @var string $tipPre
     *
     * @Column(name="tip_pre", type="string", length=2, nullable=true)
     */
    public $tipPre;

    /**
     * @var string $autPrc
     *
     * @Column(name="aut_prc", type="string", length=1, nullable=true)
     */
    public $autPrc;

    /**
     * @var smallint $uAutprc
     *
     * @Column(name="u_autprc", type="smallint", nullable=true)
     */
    public $uAutprc;

    /**
     * @var date $fAutprc
     *
     * @Column(name="f_autprc", type="date", nullable=true)
     */
    public $fAutprc;

    /**
     * @var string $hAutprc
     *
     * @Column(name="h_autprc", type="string", length=8, nullable=true)
     */
    public $hAutprc;

    /**
     * @var decimal $canAut
     *
     * @Column(name="can_aut", type="decimal", nullable=true)
     */
    public $canAut;

    /**
     * @var integer $canPr1
     *
     * @Column(name="can_pr1", type="integer", nullable=true)
     */
    public $canPr1;

    /**
     * @var integer $canPr2
     *
     * @Column(name="can_pr2", type="integer", nullable=true)
     */
    public $canPr2;

    /**
     * @var decimal $pctDs1
     *
     * @Column(name="pct_ds1", type="decimal", nullable=true)
     */
    public $pctDs1;

    /**
     * @var decimal $pctDs2
     *
     * @Column(name="pct_ds2", type="decimal", nullable=true)
     */
    public $pctDs2;

    /**
     * @var decimal $pctDs3
     *
     * @Column(name="pct_ds3", type="decimal", nullable=true)
     */
    public $pctDs3;

    /**
     * @var decimal $pctDs4
     *
     * @Column(name="pct_ds4", type="decimal", nullable=true)
     */
    public $pctDs4;

    /**
     * @var decimal $pctDs5
     *
     * @Column(name="pct_ds5", type="decimal", nullable=true)
     */
    public $pctDs5;

    /**
     * @var decimal $pctDs6
     *
     * @Column(name="pct_ds6", type="decimal", nullable=true)
     */
    public $pctDs6;

    /**
     * @var decimal $pctDs7
     *
     * @Column(name="pct_ds7", type="decimal", nullable=true)
     */
    public $pctDs7;

    /**
     * @var decimal $precio
     *
     * @Column(name="precio", type="decimal", nullable=true)
     */
    public $precio;


    /**
     * Set cveArt
     *
     * @param string $cveArt
     */
    public function setCveArt($cveArt)
    {
        $this->cveArt = $cveArt;
    }

    /**
     * Get cveArt
     *
     * @return string $cveArt
     */
    public function getCveArt()
    {
        return $this->cveArt;
    }

    /**
     * Set cveAlm
     *
     * @param string $cveAlm
     */
    public function setCveAlm($cveAlm)
    {
        $this->cveAlm = $cveAlm;
    }

    /**
     * Get cveAlm
     *
     * @return string $cveAlm
     */
    public function getCveAlm()
    {
        return $this->cveAlm;
    }

    /**
     * Set folio
     *
     * @param string $folio
     */
    public function setFolio($folio)
    {
        $this->folio = $folio;
    }

    /**
     * Get folio
     *
     * @return string $folio
     */
    public function getFolio()
    {
        return $this->folio;
    }

    /**
     * Set partid
     *
     * @param integer $partid
     */
    public function setPartid($partid)
    {
        $this->partid = $partid;
    }

    /**
     * Get partid
     *
     * @return integer $partid
     */
    public function getPartid()
    {
        return $this->partid;
    }

    /**
     * Set fMovto
     *
     * @param date $fMovto
     */
    public function setFMovto($fMovto)
    {
        $this->fMovto = $fMovto;
    }

    /**
     * Get fMovto
     *
     * @return date $fMovto
     */
    public function getFMovto()
    {
        return $this->fMovto;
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

    /**
     * Set cantid
     *
     * @param decimal $cantid
     */
    public function setCantid($cantid)
    {
        $this->cantid = $cantid;
    }

    /**
     * Get cantid
     *
     * @return decimal $cantid
     */
    public function getCantid()
    {
        return $this->cantid;
    }

    /**
     * Set faltan
     *
     * @param decimal $faltan
     */
    public function setFaltan($faltan)
    {
        $this->faltan = $faltan;
    }

    /**
     * Get faltan
     *
     * @return decimal $faltan
     */
    public function getFaltan()
    {
        return $this->faltan;
    }

    /**
     * Set import
     *
     * @param decimal $import
     */
    public function setImport($import)
    {
        $this->import = $import;
    }

    /**
     * Get import
     *
     * @return decimal $import
     */
    public function getImport()
    {
        return $this->import;
    }

    /**
     * Set descto
     *
     * @param decimal $descto
     */
    public function setDescto($descto)
    {
        $this->descto = $descto;
    }

    /**
     * Get descto
     *
     * @return decimal $descto
     */
    public function getDescto()
    {
        return $this->descto;
    }

    /**
     * Set impues
     *
     * @param decimal $impues
     */
    public function setImpues($impues)
    {
        $this->impues = $impues;
    }

    /**
     * Get impues
     *
     * @return decimal $impues
     */
    public function getImpues()
    {
        return $this->impues;
    }

    /**
     * Set costo
     *
     * @param decimal $costo
     */
    public function setCosto($costo)
    {
        $this->costo = $costo;
    }

    /**
     * Get costo
     *
     * @return decimal $costo
     */
    public function getCosto()
    {
        return $this->costo;
    }

    /**
     * Set costop
     *
     * @param decimal $costop
     */
    public function setCostop($costop)
    {
        $this->costop = $costop;
    }

    /**
     * Get costop
     *
     * @return decimal $costop
     */
    public function getCostop()
    {
        return $this->costop;
    }

    /**
     * Set tipCam
     *
     * @param decimal $tipCam
     */
    public function setTipCam($tipCam)
    {
        $this->tipCam = $tipCam;
    }

    /**
     * Get tipCam
     *
     * @return decimal $tipCam
     */
    public function getTipCam()
    {
        return $this->tipCam;
    }

    /**
     * Set status
     *
     * @param string $status
     */
    public function setStatus($status)
    {
        $this->status = $status;
    }

    /**
     * Get status
     *
     * @return string $status
     */
    public function getStatus()
    {
        return $this->status;
    }

    /**
     * Set conApl
     *
     * @param string $conApl
     */
    public function setConApl($conApl)
    {
        $this->conApl = $conApl;
    }

    /**
     * Get conApl
     *
     * @return string $conApl
     */
    public function getConApl()
    {
        return $this->conApl;
    }

    /**
     * Set aplica
     *
     * @param string $aplica
     */
    public function setAplica($aplica)
    {
        $this->aplica = $aplica;
    }

    /**
     * Get aplica
     *
     * @return string $aplica
     */
    public function getAplica()
    {
        return $this->aplica;
    }

    /**
     * Set refere
     *
     * @param string $refere
     */
    public function setRefere($refere)
    {
        $this->refere = $refere;
    }

    /**
     * Get refere
     *
     * @return string $refere
     */
    public function getRefere()
    {
        return $this->refere;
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
     * Set codImp
     *
     * @param string $codImp
     */
    public function setCodImp($codImp)
    {
        $this->codImp = $codImp;
    }

    /**
     * Get codImp
     *
     * @return string $codImp
     */
    public function getCodImp()
    {
        return $this->codImp;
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
     * Set tipPre
     *
     * @param string $tipPre
     */
    public function setTipPre($tipPre)
    {
        $this->tipPre = $tipPre;
    }

    /**
     * Get tipPre
     *
     * @return string $tipPre
     */
    public function getTipPre()
    {
        return $this->tipPre;
    }

    /**
     * Set autPrc
     *
     * @param string $autPrc
     */
    public function setAutPrc($autPrc)
    {
        $this->autPrc = $autPrc;
    }

    /**
     * Get autPrc
     *
     * @return string $autPrc
     */
    public function getAutPrc()
    {
        return $this->autPrc;
    }

    /**
     * Set uAutprc
     *
     * @param smallint $uAutprc
     */
    public function setUAutprc($uAutprc)
    {
        $this->uAutprc = $uAutprc;
    }

    /**
     * Get uAutprc
     *
     * @return smallint $uAutprc
     */
    public function getUAutprc()
    {
        return $this->uAutprc;
    }

    /**
     * Set fAutprc
     *
     * @param date $fAutprc
     */
    public function setFAutprc($fAutprc)
    {
        $this->fAutprc = $fAutprc;
    }

    /**
     * Get fAutprc
     *
     * @return date $fAutprc
     */
    public function getFAutprc()
    {
        return $this->fAutprc;
    }

    /**
     * Set hAutprc
     *
     * @param string $hAutprc
     */
    public function setHAutprc($hAutprc)
    {
        $this->hAutprc = $hAutprc;
    }

    /**
     * Get hAutprc
     *
     * @return string $hAutprc
     */
    public function getHAutprc()
    {
        return $this->hAutprc;
    }

    /**
     * Set canAut
     *
     * @param decimal $canAut
     */
    public function setCanAut($canAut)
    {
        $this->canAut = $canAut;
    }

    /**
     * Get canAut
     *
     * @return decimal $canAut
     */
    public function getCanAut()
    {
        return $this->canAut;
    }

    /**
     * Set canPr1
     *
     * @param integer $canPr1
     */
    public function setCanPr1($canPr1)
    {
        $this->canPr1 = $canPr1;
    }

    /**
     * Get canPr1
     *
     * @return integer $canPr1
     */
    public function getCanPr1()
    {
        return $this->canPr1;
    }

    /**
     * Set canPr2
     *
     * @param integer $canPr2
     */
    public function setCanPr2($canPr2)
    {
        $this->canPr2 = $canPr2;
    }

    /**
     * Get canPr2
     *
     * @return integer $canPr2
     */
    public function getCanPr2()
    {
        return $this->canPr2;
    }

    /**
     * Set pctDs1
     *
     * @param decimal $pctDs1
     */
    public function setPctDs1($pctDs1)
    {
        $this->pctDs1 = $pctDs1;
    }

    /**
     * Get pctDs1
     *
     * @return decimal $pctDs1
     */
    public function getPctDs1()
    {
        return $this->pctDs1;
    }

    /**
     * Set pctDs2
     *
     * @param decimal $pctDs2
     */
    public function setPctDs2($pctDs2)
    {
        $this->pctDs2 = $pctDs2;
    }

    /**
     * Get pctDs2
     *
     * @return decimal $pctDs2
     */
    public function getPctDs2()
    {
        return $this->pctDs2;
    }

    /**
     * Set pctDs3
     *
     * @param decimal $pctDs3
     */
    public function setPctDs3($pctDs3)
    {
        $this->pctDs3 = $pctDs3;
    }

    /**
     * Get pctDs3
     *
     * @return decimal $pctDs3
     */
    public function getPctDs3()
    {
        return $this->pctDs3;
    }

    /**
     * Set pctDs4
     *
     * @param decimal $pctDs4
     */
    public function setPctDs4($pctDs4)
    {
        $this->pctDs4 = $pctDs4;
    }

    /**
     * Get pctDs4
     *
     * @return decimal $pctDs4
     */
    public function getPctDs4()
    {
        return $this->pctDs4;
    }

    /**
     * Set pctDs5
     *
     * @param decimal $pctDs5
     */
    public function setPctDs5($pctDs5)
    {
        $this->pctDs5 = $pctDs5;
    }

    /**
     * Get pctDs5
     *
     * @return decimal $pctDs5
     */
    public function getPctDs5()
    {
        return $this->pctDs5;
    }

    /**
     * Set pctDs6
     *
     * @param decimal $pctDs6
     */
    public function setPctDs6($pctDs6)
    {
        $this->pctDs6 = $pctDs6;
    }

    /**
     * Get pctDs6
     *
     * @return decimal $pctDs6
     */
    public function getPctDs6()
    {
        return $this->pctDs6;
    }

    /**
     * Set pctDs7
     *
     * @param decimal $pctDs7
     */
    public function setPctDs7($pctDs7)
    {
        $this->pctDs7 = $pctDs7;
    }

    /**
     * Get pctDs7
     *
     * @return decimal $pctDs7
     */
    public function getPctDs7()
    {
        return $this->pctDs7;
    }

    /**
     * Set precio
     *
     * @param decimal $precio
     */
    public function setPrecio($precio)
    {
        $this->precio = $precio;
    }

    /**
     * Get precio
     *
     * @return decimal $precio
     */
    public function getPrecio()
    {
        return $this->precio;
    }
}