<?php

namespace Admi;

/**
 * MaPromo
 *
 * @Table(name="ma_promo")
 * @Entity
 */
class MaPromo
{
    public function getASClassName()
    {
        return 'Admi.MaPromo';
    }

    /**
     * @var string $clave
     *
     * @Column(name="clave", type="string", length=6, nullable=false)
     * @Id
     */
    public $clave;

    /**
     * @var string $vtaCom
     *
     * @Column(name="vta_com", type="string", length=1, nullable=true)
     */
    public $vtaCom;

    /**
     * @var string $descri
     *
     * @Column(name="descri", type="string", length=40, nullable=true)
     */
    public $descri;

    /**
     * @var string $cvePrv
     *
     * @Column(name="cve_prv", type="string", length=6, nullable=true)
     */
    public $cvePrv;

    /**
     * @var string $tipPro
     *
     * @Column(name="tip_pro", type="string", length=1, nullable=true)
     */
    public $tipPro;

    /**
     * @var date $fInicio
     *
     * @Column(name="f_inicio", type="date", nullable=true)
     */
    public $fInicio;

    /**
     * @var date $fFinal
     *
     * @Column(name="f_final", type="date", nullable=true)
     */
    public $fFinal;

    /**
     * @var string $tipVig
     *
     * @Column(name="tip_vig", type="string", length=1, nullable=true)
     */
    public $tipVig;

    /**
     * @var string $folEve
     *
     * @Column(name="fol_eve", type="string", length=9, nullable=true)
     */
    public $folEve;

    /**
     * @var decimal $totPro
     *
     * @Column(name="tot_pro", type="decimal", nullable=true)
     */
    public $totPro;

    /**
     * @var decimal $totCob
     *
     * @Column(name="tot_cob", type="decimal", nullable=true)
     */
    public $totCob;

    /**
     * @var string $status
     *
     * @Column(name="status", type="string", length=1, nullable=true)
     */
    public $status;

    /**
     * @var string $obser1
     *
     * @Column(name="obser1", type="string", length=70, nullable=true)
     */
    public $obser1;

    /**
     * @var string $obser2
     *
     * @Column(name="obser2", type="string", length=70, nullable=true)
     */
    public $obser2;

    /**
     * @var string $obser3
     *
     * @Column(name="obser3", type="string", length=70, nullable=true)
     */
    public $obser3;

    /**
     * @var string $obser4
     *
     * @Column(name="obser4", type="string", length=70, nullable=true)
     */
    public $obser4;

    /**
     * @var string $nomVnd
     *
     * @Column(name="nom_vnd", type="string", length=40, nullable=true)
     */
    public $nomVnd;

    /**
     * @var string $almVal
     *
     * @Column(name="alm_val", type="string", length=250, nullable=true)
     */
    public $almVal;

    /**
     * @var date $fCambio
     *
     * @Column(name="f_cambio", type="date", nullable=true)
     */
    public $fCambio;

    /**
     * @var decimal $proYad
     *
     * @Column(name="pro_yad", type="decimal", nullable=true)
     */
    public $proYad;

    /**
     * @var decimal $cobYad
     *
     * @Column(name="cob_yad", type="decimal", nullable=true)
     */
    public $cobYad;

    /**
     * @var decimal $totNoc
     *
     * @Column(name="tot_noc", type="decimal", nullable=true)
     */
    public $totNoc;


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
     * Set vtaCom
     *
     * @param string $vtaCom
     */
    public function setVtaCom($vtaCom)
    {
        $this->vtaCom = $vtaCom;
    }

    /**
     * Get vtaCom
     *
     * @return string $vtaCom
     */
    public function getVtaCom()
    {
        return $this->vtaCom;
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
     * Set cvePrv
     *
     * @param string $cvePrv
     */
    public function setCvePrv($cvePrv)
    {
        $this->cvePrv = $cvePrv;
    }

    /**
     * Get cvePrv
     *
     * @return string $cvePrv
     */
    public function getCvePrv()
    {
        return $this->cvePrv;
    }

    /**
     * Set tipPro
     *
     * @param string $tipPro
     */
    public function setTipPro($tipPro)
    {
        $this->tipPro = $tipPro;
    }

    /**
     * Get tipPro
     *
     * @return string $tipPro
     */
    public function getTipPro()
    {
        return $this->tipPro;
    }

    /**
     * Set fInicio
     *
     * @param date $fInicio
     */
    public function setFInicio($fInicio)
    {
        $this->fInicio = $fInicio;
    }

    /**
     * Get fInicio
     *
     * @return date $fInicio
     */
    public function getFInicio()
    {
        return $this->fInicio;
    }

    /**
     * Set fFinal
     *
     * @param date $fFinal
     */
    public function setFFinal($fFinal)
    {
        $this->fFinal = $fFinal;
    }

    /**
     * Get fFinal
     *
     * @return date $fFinal
     */
    public function getFFinal()
    {
        return $this->fFinal;
    }

    /**
     * Set tipVig
     *
     * @param string $tipVig
     */
    public function setTipVig($tipVig)
    {
        $this->tipVig = $tipVig;
    }

    /**
     * Get tipVig
     *
     * @return string $tipVig
     */
    public function getTipVig()
    {
        return $this->tipVig;
    }

    /**
     * Set folEve
     *
     * @param string $folEve
     */
    public function setFolEve($folEve)
    {
        $this->folEve = $folEve;
    }

    /**
     * Get folEve
     *
     * @return string $folEve
     */
    public function getFolEve()
    {
        return $this->folEve;
    }

    /**
     * Set totPro
     *
     * @param decimal $totPro
     */
    public function setTotPro($totPro)
    {
        $this->totPro = $totPro;
    }

    /**
     * Get totPro
     *
     * @return decimal $totPro
     */
    public function getTotPro()
    {
        return $this->totPro;
    }

    /**
     * Set totCob
     *
     * @param decimal $totCob
     */
    public function setTotCob($totCob)
    {
        $this->totCob = $totCob;
    }

    /**
     * Get totCob
     *
     * @return decimal $totCob
     */
    public function getTotCob()
    {
        return $this->totCob;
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
     * Set obser1
     *
     * @param string $obser1
     */
    public function setObser1($obser1)
    {
        $this->obser1 = $obser1;
    }

    /**
     * Get obser1
     *
     * @return string $obser1
     */
    public function getObser1()
    {
        return $this->obser1;
    }

    /**
     * Set obser2
     *
     * @param string $obser2
     */
    public function setObser2($obser2)
    {
        $this->obser2 = $obser2;
    }

    /**
     * Get obser2
     *
     * @return string $obser2
     */
    public function getObser2()
    {
        return $this->obser2;
    }

    /**
     * Set obser3
     *
     * @param string $obser3
     */
    public function setObser3($obser3)
    {
        $this->obser3 = $obser3;
    }

    /**
     * Get obser3
     *
     * @return string $obser3
     */
    public function getObser3()
    {
        return $this->obser3;
    }

    /**
     * Set obser4
     *
     * @param string $obser4
     */
    public function setObser4($obser4)
    {
        $this->obser4 = $obser4;
    }

    /**
     * Get obser4
     *
     * @return string $obser4
     */
    public function getObser4()
    {
        return $this->obser4;
    }

    /**
     * Set nomVnd
     *
     * @param string $nomVnd
     */
    public function setNomVnd($nomVnd)
    {
        $this->nomVnd = $nomVnd;
    }

    /**
     * Get nomVnd
     *
     * @return string $nomVnd
     */
    public function getNomVnd()
    {
        return $this->nomVnd;
    }

    /**
     * Set almVal
     *
     * @param string $almVal
     */
    public function setAlmVal($almVal)
    {
        $this->almVal = $almVal;
    }

    /**
     * Get almVal
     *
     * @return string $almVal
     */
    public function getAlmVal()
    {
        return $this->almVal;
    }

    /**
     * Set fCambio
     *
     * @param date $fCambio
     */
    public function setFCambio($fCambio)
    {
        $this->fCambio = $fCambio;
    }

    /**
     * Get fCambio
     *
     * @return date $fCambio
     */
    public function getFCambio()
    {
        return $this->fCambio;
    }

    /**
     * Set proYad
     *
     * @param decimal $proYad
     */
    public function setProYad($proYad)
    {
        $this->proYad = $proYad;
    }

    /**
     * Get proYad
     *
     * @return decimal $proYad
     */
    public function getProYad()
    {
        return $this->proYad;
    }

    /**
     * Set cobYad
     *
     * @param decimal $cobYad
     */
    public function setCobYad($cobYad)
    {
        $this->cobYad = $cobYad;
    }

    /**
     * Get cobYad
     *
     * @return decimal $cobYad
     */
    public function getCobYad()
    {
        return $this->cobYad;
    }

    /**
     * Set totNoc
     *
     * @param decimal $totNoc
     */
    public function setTotNoc($totNoc)
    {
        $this->totNoc = $totNoc;
    }

    /**
     * Get totNoc
     *
     * @return decimal $totNoc
     */
    public function getTotNoc()
    {
        return $this->totNoc;
    }
}