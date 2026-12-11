<?php

namespace Admi;

/**
 * DePrear
 *
 * @Table(name="de_prear")
 * @Entity
 */
class DePrear
{
    public function getASClassName()
    {
        return 'Admi.DePrear';
    }

    /**
     * @var string $cveArt
     *
     * @Column(name="cve_art", type="string", length=30, nullable=false)
     * @Id
     */
    public $cveArt;

    /**
     * @var string $tipPre
     *
     * @Column(name="tip_pre", type="string", length=2, nullable=false)
     * @Id
     */
    public $tipPre;

    /**
     * @var date $fCambio
     *
     * @Column(name="f_cambio", type="date", nullable=false)
     */
    public $fCambio;

    /**
     * @var decimal $preAnt
     *
     * @Column(name="pre_ant", type="decimal", nullable=false)
     * @Id
     */
    public $preAnt;

    /**
     * @var decimal $preNue
     *
     * @Column(name="pre_nue", type="decimal", nullable=false)
     * @Id
     */
    public $preNue;

    /**
     * @var integer $uActual
     *
     * @Column(name="u_actual", type="integer", nullable=false)
     * @Id
     */
    public $uActual;

    /**
     * @var date $fActual
     *
     * @Column(name="f_actual", type="date", nullable=false)
     */
    public $fActual;

    /**
     * @var string $hActual
     *
     * @Column(name="h_actual", type="string", length=8, nullable=false)
     * @Id
     */
    public $hActual;

    /**
     * @var string $cveMon
     *
     * @Column(name="cve_mon", type="string", length=2, nullable=false)
     * @Id
     */
    public $cveMon;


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
     * Set preAnt
     *
     * @param decimal $preAnt
     */
    public function setPreAnt($preAnt)
    {
        $this->preAnt = $preAnt;
    }

    /**
     * Get preAnt
     *
     * @return decimal $preAnt
     */
    public function getPreAnt()
    {
        return $this->preAnt;
    }

    /**
     * Set preNue
     *
     * @param decimal $preNue
     */
    public function setPreNue($preNue)
    {
        $this->preNue = $preNue;
    }

    /**
     * Get preNue
     *
     * @return decimal $preNue
     */
    public function getPreNue()
    {
        return $this->preNue;
    }

    /**
     * Set uActual
     *
     * @param integer $uActual
     */
    public function setUActual($uActual)
    {
        $this->uActual = $uActual;
    }

    /**
     * Get uActual
     *
     * @return integer $uActual
     */
    public function getUActual()
    {
        return $this->uActual;
    }

    /**
     * Set fActual
     *
     * @param date $fActual
     */
    public function setFActual($fActual)
    {
        $this->fActual = $fActual;
    }

    /**
     * Get fActual
     *
     * @return date $fActual
     */
    public function getFActual()
    {
        return $this->fActual;
    }

    /**
     * Set hActual
     *
     * @param string $hActual
     */
    public function setHActual($hActual)
    {
        $this->hActual = $hActual;
    }

    /**
     * Get hActual
     *
     * @return string $hActual
     */
    public function getHActual()
    {
        return $this->hActual;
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